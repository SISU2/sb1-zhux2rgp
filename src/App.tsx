import React, { useEffect } from 'react'
import { useAuthStore } from './store/auth'
import { useAppStore } from './store/app'
import LandingPage from './components/Landing/LandingPage'
import LoginForm from './components/Auth/LoginForm'
import Header from './components/Layout/Header'
import Dashboard from './components/Dashboard'
import ProfileModal from './components/Profile/ProfileModal'
import OnboardingTour from './components/Onboarding/OnboardingTour'

function App() {
  const [isSignUp, setIsSignUp] = React.useState(false)
  const [showProfile, setShowProfile] = React.useState(false)
  const [hasStartedAuthFlow, setHasStartedAuthFlow] = React.useState(false)
  
  const { user, loading, initialize } = useAuthStore()
  const { setShowOnboarding } = useAppStore()

  useEffect(() => {
    initialize()
  }, [initialize])

  // FORCE Dark Mode ALWAYS
  useEffect(() => {
    const html = document.documentElement
    const body = document.body
    
    // ALWAYS add dark class
    html.classList.add('dark')
    body.classList.add('dark')
    
    // Force dark background
    body.style.backgroundColor = '#111827' // gray-900
    body.style.color = '#f9fafb' // gray-50
    
    console.log('DARK MODE FORCED - ALWAYS ON')
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="text-slate-400 text-sm">Your Invoice wird geladen...</p>
        </div>
      </div>
    )
  }

  // Show landing page for non-authenticated users who haven't started auth flow
  if (!user && !hasStartedAuthFlow) {
    return (
      <LandingPage 
        onGetStarted={() => setHasStartedAuthFlow(true)} 
      />
    )
  }

  // Show login form for non-authenticated users who have started auth flow
  if (!user && hasStartedAuthFlow) {
    return (
      <LoginForm 
        onToggleMode={() => setIsSignUp(!isSignUp)} 
        isSignUp={isSignUp} 
        onBackToLanding={() => setHasStartedAuthFlow(false)}
      />
    )
  }

  return (
    <div className="min-h-screen bg-slate-900">
      <Header 
        onProfileClick={() => setShowProfile(true)} 
      />
      <Dashboard />
      
      <ProfileModal
        isOpen={showProfile}
        onClose={() => setShowProfile(false)}
      />
      
      <OnboardingTour />
    </div>
  )
}

export default App