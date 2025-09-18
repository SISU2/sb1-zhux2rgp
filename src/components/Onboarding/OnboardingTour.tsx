import React, { useState, useEffect } from 'react'
import { useAuthStore } from '../../store/auth'
import { useAppStore } from '../../store/app'
import { X, ArrowRight, CheckCircle, Users, FileText, Palette, BarChart3, Plus, Eye, Download } from 'lucide-react'

export default function OnboardingTour() {
  const [currentStep, setCurrentStep] = useState(0)
  const { updateProfile } = useAuthStore()
  const { showOnboarding, setShowOnboarding, setActiveTab } = useAppStore()

  const steps = [
    {
      title: '🎉 Willkommen bei Your Invoice!',
      content: 'Herzlich willkommen! Ich führe Sie durch alle wichtigen Funktionen, damit Sie sofort professionelle Rechnungen erstellen können. Lassen Sie uns gemeinsam starten!',
      icon: <CheckCircle className="h-6 w-6 text-emerald-400" />,
      target: null,
      action: null
    },
    {
      title: '📊 Dashboard - Ihr Überblick',
      content: 'Hier sehen Sie alle wichtigen Kennzahlen auf einen Blick: Gesamtumsatz, bezahlte Rechnungen, überfällige Beträge und Ihre neuesten Aktivitäten. Das Dashboard ist Ihr Kontrollzentrum.',
      icon: <BarChart3 className="h-6 w-6 text-blue-400" />,
      target: 'dashboard-tab',
      action: () => setActiveTab('dashboard')
    },
    {
      title: '👥 Kunden verwalten - Der erste Schritt',
      content: 'Bevor Sie Rechnungen erstellen, fügen Sie Ihre Kunden hinzu. Speichern Sie Name, E-Mail und Adresse - das spart später viel Zeit beim Rechnungen schreiben.',
      icon: <Users className="h-6 w-6 text-violet-400" />,
      target: 'clients-tab',
      action: () => setActiveTab('clients')
    },
    {
      title: '➕ Neuen Kunden hinzufügen',
      content: 'Klicken Sie auf "Neuer Kunde" um Ihren ersten Kunden anzulegen. Sie benötigen mindestens den Namen - E-Mail und Adresse sind optional, aber empfohlen für professionelle Rechnungen.',
      icon: <Plus className="h-6 w-6 text-emerald-400" />,
      target: 'add-client-button',
      action: () => setActiveTab('clients')
    },
    {
      title: '📄 Rechnungen erstellen - Das Herzstück',
      content: 'Hier erstellen und verwalten Sie alle Ihre Rechnungen. Sie können einzelne Rechnungen oder wiederkehrende Rechnungen für regelmäßige Kunden erstellen.',
      icon: <FileText className="h-6 w-6 text-blue-400" />,
      target: 'invoices-tab',
      action: () => setActiveTab('invoices')
    },
    {
      title: '🔄 Wiederkehrende Rechnungen',
      content: 'Sparen Sie Zeit mit wiederkehrenden Rechnungen! Perfekt für monatliche Abonnements oder regelmäßige Dienstleistungen. Einmal einrichten, automatisch erstellen lassen.',
      icon: <FileText className="h-6 w-6 text-green-400" />,
      target: 'recurring-button',
      action: () => setActiveTab('invoices')
    },
    {
      title: '👁️ Rechnungen anzeigen und bearbeiten',
      content: 'Klicken Sie auf das Auge-Symbol um Rechnungen anzuzeigen, auf den Stift zum Bearbeiten. Jede Rechnung kann als PDF exportiert werden - perfekt zum Versenden an Kunden.',
      icon: <Eye className="h-6 w-6 text-amber-400" />,
      target: 'invoice-actions',
      action: () => setActiveTab('invoices')
    },
    {
      title: '📥 PDF-Export - Professionell versenden',
      content: 'Exportieren Sie Ihre Rechnungen als PDF mit Ihrem eigenen Logo und Design. Die PDFs sind druckfertig und perfekt für den E-Mail-Versand an Ihre Kunden.',
      icon: <Download className="h-6 w-6 text-rose-400" />,
      target: 'pdf-export',
      action: () => setActiveTab('invoices')
    },
    {
      title: '🎨 Rechnungsvorlage anpassen',
      content: 'Passen Sie das Design Ihrer Rechnungen an Ihre Marke an: Farben, Schriftarten, Logo-Position und benutzerdefinierte Felder. Machen Sie Ihre Rechnungen einzigartig!',
      icon: <Palette className="h-6 w-6 text-purple-400" />,
      target: 'template-tab',
      action: () => setActiveTab('template')
    },
    {
      title: '⚙️ Profil einrichten - Fast geschafft!',
      content: 'Laden Sie Ihr Firmenlogo hoch und vervollständigen Sie Ihr Profil. Das Logo erscheint dann automatisch auf allen Ihren Rechnungen - für einen professionellen Auftritt.',
      icon: <Users className="h-6 w-6 text-indigo-400" />,
      target: 'profile-button',
      action: null
    },
    {
      title: '🚀 Bereit zum Durchstarten!',
      content: 'Perfekt! Sie kennen jetzt alle wichtigen Funktionen. Starten Sie mit dem Anlegen Ihres ersten Kunden, dann erstellen Sie Ihre erste Rechnung. Bei Fragen können Sie diese Tour jederzeit wiederholen.',
      icon: <CheckCircle className="h-6 w-6 text-emerald-400" />,
      target: null,
      action: null
    }
  ]

  useEffect(() => {
    if (showOnboarding) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [showOnboarding])

  useEffect(() => {
    // Execute action when step changes
    const currentStepData = steps[currentStep]
    if (currentStepData?.action) {
      currentStepData.action()
    }
  }, [currentStep])

  if (!showOnboarding) return null

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      completeOnboarding()
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const completeOnboarding = async () => {
    await updateProfile({ onboarding_completed: true })
    setShowOnboarding(false)
    setCurrentStep(0)
    // Navigate back to dashboard
    setActiveTab('dashboard')
  }

  const skipOnboarding = () => {
    completeOnboarding()
  }

  const goToStep = (stepIndex: number) => {
    setCurrentStep(stepIndex)
  }

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" />
      
      {/* Tour Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div className="bg-slate-800 rounded-xl shadow-2xl max-w-lg w-full p-6 border border-slate-700">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm mr-4">
                {currentStep + 1}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">
                  {steps[currentStep].title}
                </h3>
                <div className="text-xs text-slate-400">
                  Schritt {currentStep + 1} von {steps.length}
                </div>
              </div>
            </div>
            <button
              onClick={skipOnboarding}
              className="text-slate-400 hover:text-slate-200 transition-colors p-1"
              title="Tour beenden"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Step Icon */}
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-slate-700/50 rounded-full flex items-center justify-center">
              {steps[currentStep].icon}
            </div>
          </div>

          <div className="text-center mb-8">
            <p className="text-slate-300 leading-relaxed text-sm">
              {steps[currentStep].content}
            </p>
          </div>

          {/* Progress Dots */}
          <div className="flex justify-center space-x-2 mb-6">
            {steps.map((_, index) => (
              <button
                key={index}
                onClick={() => goToStep(index)}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  index === currentStep
                    ? 'bg-blue-500 w-6'
                    : index < currentStep
                    ? 'bg-emerald-500'
                    : 'bg-slate-600 hover:bg-slate-500'
                }`}
                title={`Zu Schritt ${index + 1}`}
              />
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <div className="flex space-x-2">
              {currentStep > 0 && (
                <button
                  onClick={prevStep}
                  className="px-4 py-2 text-sm text-slate-400 hover:text-slate-200 transition-colors"
                >
                  ← Zurück
                </button>
              )}
            </div>

            <div className="flex space-x-3">
              <button
                onClick={skipOnboarding}
                className="px-4 py-2 text-sm text-slate-400 hover:text-slate-200 transition-colors"
              >
                Tour beenden
              </button>
              <button
                onClick={nextStep}
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg text-sm font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center shadow-lg"
              >
                {currentStep === steps.length - 1 ? (
                  <>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Los geht's!
                  </>
                ) : (
                  <>
                    Weiter
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Quick Tips */}
          {currentStep === 0 && (
            <div className="mt-6 pt-4 border-t border-slate-700">
              <div className="text-xs text-slate-400 text-center">
                💡 <strong>Tipp:</strong> Diese Tour dauert nur 2 Minuten und zeigt Ihnen alles Wichtige!
              </div>
            </div>
          )}

          {currentStep === steps.length - 1 && (
            <div className="mt-6 pt-4 border-t border-slate-700">
              <div className="text-xs text-slate-400 text-center">
                🎯 <strong>Nächste Schritte:</strong> Kunde anlegen → Rechnung erstellen → PDF exportieren
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}