/*
  # Fix user profile creation trigger

  1. Updates
    - Fix the create_user_profile trigger function to handle all required fields
    - Ensure proper error handling and permissions
    - Add proper default values for all columns

  2. Security
    - Maintain RLS policies for user_profiles table
    - Ensure trigger runs with proper permissions
*/

-- Drop and recreate the trigger function with proper error handling
DROP FUNCTION IF EXISTS create_user_profile() CASCADE;

CREATE OR REPLACE FUNCTION create_user_profile()
RETURNS TRIGGER
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO public.user_profiles (
    id,
    company_name,
    logo_url,
    onboarding_completed,
    theme,
    created_at
  )
  VALUES (
    NEW.id,
    NULL,
    NULL,
    false,
    'light',
    now()
  );
  
  RETURN NEW;
EXCEPTION
  WHEN OTHERS THEN
    -- Log the error but don't fail the user creation
    RAISE WARNING 'Failed to create user profile for user %: %', NEW.id, SQLERRM;
    RETURN NEW;
END;
$$;

-- Recreate the trigger
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION create_user_profile();

-- Ensure the user_profiles table has proper RLS policies
DROP POLICY IF EXISTS "Users can manage own profile" ON user_profiles;

CREATE POLICY "Users can manage own profile"
  ON user_profiles
  FOR ALL
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Add a policy for the trigger to insert profiles
DROP POLICY IF EXISTS "Enable insert for authenticated users during signup" ON user_profiles;

CREATE POLICY "Enable insert for authenticated users during signup"
  ON user_profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (true);