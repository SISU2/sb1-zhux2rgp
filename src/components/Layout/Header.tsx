import React, { useState } from 'react'
import { useAuthStore } from '../../store/auth'
import { useAppStore } from '../../store/app'
import { User, LogOut, Settings, Menu, X } from 'lucide-react'

interface HeaderProps {
  onProfileClick: () => void
}

export default function Header({ onProfileClick }: HeaderProps) {
  const [showDropdown, setShowDropdown] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  
  const { user, signOut, profile } = useAuthStore()
  const { activeTab, setActiveTab } = useAppStore()

  return (
    <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-xl font-semibold text-white">
              Your Invoice
            </h1>
            <span className="ml-3 px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded-full font-medium">
              Kostenlos
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <nav className="flex space-x-1">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                  activeTab === 'dashboard'
                    ? 'bg-slate-700 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setActiveTab('invoices')}
                className={`px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                  activeTab === 'invoices'
                    ? 'bg-slate-700 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                Rechnungen
              </button>
              <button
                onClick={() => setActiveTab('clients')}
                className={`px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                  activeTab === 'clients'
                    ? 'bg-slate-700 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                Kunden
              </button>
              <button
                onClick={() => setActiveTab('template')}
                className={`px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                  activeTab === 'template'
                    ? 'bg-slate-700 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                Vorlage
              </button>
            </nav>

            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center space-x-3 text-sm bg-slate-700/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 p-2 hover:bg-slate-700 transition-colors"
              >
                <div className="w-7 h-7 bg-blue-500 rounded-lg flex items-center justify-center">
                  <User className="h-4 w-4 text-white" />
                </div>
                <span className="text-slate-300 font-medium">
                  {profile?.company_name || user?.email}
                </span>
              </button>

              {showDropdown && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-slate-800 rounded-lg shadow-xl py-2 z-30 border border-slate-700">
                  <button
                    onClick={() => {
                      onProfileClick()
                      setShowDropdown(false)
                    }}
                    className="flex items-center px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white w-full text-left transition-colors"
                  >
                    <Settings className="h-4 w-4 mr-3" />
                    Mein Profil
                  </button>
                  <button
                    onClick={signOut}
                    className="flex items-center px-4 py-2 text-sm text-rose-400 hover:bg-slate-700 hover:text-rose-300 w-full text-left transition-colors"
                  >
                    <LogOut className="h-4 w-4 mr-3" />
                    Abmelden
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="md:hidden p-2 text-slate-400 hover:text-white transition-colors"
          >
            {showMobileMenu ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {showMobileMenu && (
          <div className="md:hidden py-4 border-t border-slate-700">
            <nav className="flex flex-col space-y-2 mb-4">
              <button
                onClick={() => {
                  setActiveTab('dashboard')
                  setShowMobileMenu(false)
                }}
                className={`px-3 py-2 rounded-lg text-sm font-medium text-left transition-colors ${
                  activeTab === 'dashboard'
                    ? 'bg-blue-500/20 text-blue-400'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => {
                  setActiveTab('invoices')
                  setShowMobileMenu(false)
                }}
                className={`px-3 py-2 rounded-lg text-sm font-medium text-left transition-colors ${
                  activeTab === 'invoices'
                    ? 'bg-blue-500/20 text-blue-400'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                Rechnungen
              </button>
              <button
                onClick={() => {
                  setActiveTab('clients')
                  setShowMobileMenu(false)
                }}
                className={`px-3 py-2 rounded-lg text-sm font-medium text-left transition-colors ${
                  activeTab === 'clients'
                    ? 'bg-blue-500/20 text-blue-400'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                Kunden
              </button>
              <button
                onClick={() => {
                  setActiveTab('template')
                  setShowMobileMenu(false)
                }}
                className={`px-3 py-2 rounded-lg text-sm font-medium text-left transition-colors ${
                  activeTab === 'template'
                    ? 'bg-blue-500/20 text-blue-400'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                Vorlage
              </button>
            </nav>

            <div className="flex items-center justify-between pt-4 border-t border-slate-700">
              <button
                onClick={() => {
                  onProfileClick()
                  setShowMobileMenu(false)
                }}
                className="flex items-center text-sm text-slate-300 hover:text-white transition-colors"
              >
                <Settings className="h-4 w-4 mr-2" />
                Mein Profil
              </button>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={signOut}
                  className="p-2 text-rose-400 hover:text-rose-300 transition-colors"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}