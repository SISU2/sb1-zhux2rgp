import React, { useState } from 'react'
import { useAuthStore } from '../../store/auth'
import { Mail, Lock, Eye, EyeOff, Building } from 'lucide-react'

interface LoginFormProps {
  onToggleMode: () => void
  isSignUp: boolean
  onBackToLanding?: () => void
}

export default function LoginForm({ onToggleMode, isSignUp, onBackToLanding }: LoginFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const { signIn, signUp } = useAuthStore()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const result = isSignUp 
        ? await signUp(email, password, companyName)
        : await signIn(email, password)

      if (result.error) {
        setError(result.error.message)
      }
    } catch (err) {
      setError('Ein unerwarteter Fehler ist aufgetreten')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {onBackToLanding && (
          <div className="text-center">
            <button
              onClick={onBackToLanding}
              className="text-sm text-blue-400 hover:text-blue-300 transition-colors flex items-center justify-center mx-auto"
            >
              ← Zurück zur Startseite
            </button>
          </div>
        )}
        
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white">
            Your Invoice
          </h1>
          <p className="mt-2 text-slate-300">
            {isSignUp ? 'Erstellen Sie Ihr kostenloses Konto' : 'Melden Sie sich in Ihr Konto an'}
          </p>
        </div>

        <form className="mt-8 space-y-6 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-8 rounded-xl shadow-2xl" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-500/20 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          {isSignUp && (
            <div>
              <label htmlFor="companyName" className="block text-sm font-medium text-white mb-2">
                Firmenname
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Building className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  id="companyName"
                  type="text"
                  required={isSignUp}
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-slate-600 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-700/50 text-white backdrop-blur-sm"
                  placeholder="Meine Firma GmbH"
                />
              </div>
            </div>
          )}

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
              E-Mail-Adresse
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-slate-400" />
              </div>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-slate-600 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-700/50 text-white backdrop-blur-sm"
                placeholder="ihre@email.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-white mb-2">
              Passwort
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-slate-400" />
              </div>
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full pl-10 pr-10 py-2 border border-slate-600 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-700/50 text-white backdrop-blur-sm"
                placeholder={isSignUp ? 'Mindestens 6 Zeichen' : 'Ihr Passwort'}
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5 text-slate-400" />
                ) : (
                  <Eye className="h-5 w-5 text-slate-400" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          >
            {loading ? 'Wird geladen...' : (isSignUp ? 'Konto erstellen' : 'Anmelden')}
          </button>

          <div className="text-center">
            <button
              type="button"
              onClick={onToggleMode}
              className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
            >
              {isSignUp 
                ? 'Haben Sie bereits ein Konto? Jetzt anmelden' 
                : 'Noch kein Konto? Jetzt kostenlos registrieren'
              }
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}