import React from 'react'
import { 
  FileText, 
  Users, 
  Download, 
  Palette, 
  Repeat, 
  BarChart3, 
  CheckCircle, 
  Star,
  ArrowRight,
  Shield,
  Clock,
  Euro,
  Smartphone,
  Globe,
  Zap
} from 'lucide-react'

interface LandingPageProps {
  onGetStarted: () => void
}

export default function LandingPage({ onGetStarted }: LandingPageProps) {
  const features = [
    {
      icon: <FileText className="h-8 w-8 text-blue-500" />,
      title: "Professionelle Rechnungen",
      description: "Erstellen Sie in Sekunden professionelle Rechnungen mit automatischen Berechnungen und PDF-Export."
    },
    {
      icon: <Users className="h-8 w-8 text-green-500" />,
      title: "Kundenverwaltung",
      description: "Verwalten Sie alle Kundendaten zentral und erstellen Sie Rechnungen mit nur einem Klick."
    },
    {
      icon: <Repeat className="h-8 w-8 text-purple-500" />,
      title: "Wiederkehrende Rechnungen",
      description: "Automatisieren Sie regelmäßige Abrechnungen - perfekt für Abonnements und monatliche Services."
    },
    {
      icon: <Palette className="h-8 w-8 text-pink-500" />,
      title: "Individuelles Design",
      description: "Passen Sie Ihre Rechnungen mit eigenem Logo, Farben und Layout an Ihre Marke an."
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-indigo-500" />,
      title: "Dashboard & Analytics",
      description: "Behalten Sie den Überblick über Umsätze, offene Rechnungen und Zahlungseingänge."
    },
    {
      icon: <Download className="h-8 w-8 text-orange-500" />,
      title: "PDF-Export",
      description: "Exportieren Sie Rechnungen als professionelle PDFs - perfekt für E-Mail-Versand."
    }
  ]

  const benefits = [
    {
      icon: <Clock className="h-6 w-6 text-blue-500" />,
      title: "Zeit sparen",
      description: "Bis zu 80% weniger Zeit für die Rechnungsstellung"
    },
    {
      icon: <Euro className="h-6 w-6 text-green-500" />,
      title: "Kostenlos",
      description: "Komplett kostenlos - keine versteckten Gebühren"
    },
    {
      icon: <Shield className="h-6 w-6 text-purple-500" />,
      title: "Sicher",
      description: "DSGVO-konform und sicher in der Cloud"
    },
    {
      icon: <Smartphone className="h-6 w-6 text-pink-500" />,
      title: "Überall verfügbar",
      description: "Funktioniert auf Desktop, Tablet und Smartphone"
    }
  ]

  const testimonials = [
    {
      name: "Sarah M.",
      role: "Freelance Designerin",
      content: "Endlich eine einfache Lösung für meine Rechnungen! Das Design ist super und alles funktioniert intuitiv.",
      rating: 5
    },
    {
      name: "Thomas K.",
      role: "IT-Berater",
      content: "Die wiederkehrenden Rechnungen sparen mir so viel Zeit. Perfekt für meine monatlichen Kunden!",
      rating: 5
    },
    {
      name: "Lisa R.",
      role: "Online-Shop Betreiberin",
      content: "Professionelle Rechnungen in Sekunden. Das Dashboard gibt mir den perfekten Überblick über meine Finanzen.",
      rating: 5
    }
  ]

  const faqs = [
    {
      question: "Ist Your Invoice wirklich kostenlos?",
      answer: "Ja, Your Invoice ist komplett kostenlos. Es gibt keine versteckten Gebühren oder Premium-Features. Alle Funktionen stehen Ihnen dauerhaft zur Verfügung."
    },
    {
      question: "Kann ich mein eigenes Logo verwenden?",
      answer: "Absolut! Sie können Ihr Firmenlogo hochladen und es erscheint automatisch auf allen Ihren Rechnungen. Zusätzlich können Sie Farben und Layout anpassen."
    },
    {
      question: "Wie funktionieren wiederkehrende Rechnungen?",
      answer: "Sie erstellen einmal eine Vorlage und legen fest, wie oft die Rechnung erstellt werden soll (wöchentlich, monatlich, etc.). Das System erstellt dann automatisch alle Rechnungen für Sie."
    },
    {
      question: "Sind meine Daten sicher?",
      answer: "Ja, alle Daten werden verschlüsselt und DSGVO-konform gespeichert. Ihre Daten gehören Ihnen und werden niemals an Dritte weitergegeben."
    },
    {
      question: "Kann ich die Rechnungen als PDF exportieren?",
      answer: "Ja, jede Rechnung kann als professionelles PDF exportiert werden. Perfect für den E-Mail-Versand an Ihre Kunden."
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="relative overflow-hidden">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-white">Your Invoice</h1>
              <span className="ml-3 px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded-full font-medium">
                Kostenlos
              </span>
            </div>
            <button
              onClick={onGetStarted}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              Jetzt starten
            </button>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Professionelle Rechnungen
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                in Sekunden erstellen
              </span>
            </h1>
            <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Der kostenlose Rechnungsgenerator für Freelancer, Selbstständige und kleine Unternehmen. 
              Keine Registrierung erforderlich - sofort loslegen!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <button
                onClick={onGetStarted}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center"
              >
                Kostenlos starten
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <div className="flex items-center text-slate-400">
                <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
                <span>Keine Kreditkarte erforderlich</span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">10.000+</div>
                <div className="text-slate-400">Erstellte Rechnungen</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">5.000+</div>
                <div className="text-slate-400">Zufriedene Nutzer</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">100%</div>
                <div className="text-slate-400">Kostenlos</div>
              </div>
            </div>
          </div>
        </section>
      </header>

      {/* Features Section */}
      <section className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Alles was Sie für professionelle Rechnungen brauchen
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Von der Kundenverwaltung bis zum PDF-Export - alle wichtigen Funktionen in einer App
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-slate-700/50 backdrop-blur-sm p-8 rounded-xl border border-slate-600/50 hover:border-slate-500/50 transition-all duration-200">
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-slate-300 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Warum Your Invoice?
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Die Vorteile, die unsere Nutzer am meisten schätzen
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-slate-700/50 rounded-full flex items-center justify-center mx-auto mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{benefit.title}</h3>
                <p className="text-slate-300">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Was unsere Nutzer sagen
            </h2>
            <p className="text-xl text-slate-300">
              Echte Bewertungen von echten Nutzern
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-slate-700/50 backdrop-blur-sm p-6 rounded-xl border border-slate-600/50">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-slate-300 mb-4 italic">"{testimonial.content}"</p>
                <div>
                  <div className="font-semibold text-white">{testimonial.name}</div>
                  <div className="text-slate-400 text-sm">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Häufig gestellte Fragen
            </h2>
            <p className="text-xl text-slate-300">
              Antworten auf die wichtigsten Fragen
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-slate-700/50 backdrop-blur-sm p-6 rounded-xl border border-slate-600/50">
                <h3 className="text-lg font-semibold text-white mb-3">{faq.question}</h3>
                <p className="text-slate-300 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600/20 to-purple-600/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Bereit für professionelle Rechnungen?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Starten Sie jetzt kostenlos und erstellen Sie Ihre erste Rechnung in unter 2 Minuten
          </p>
          
          <button
            onClick={onGetStarted}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center mx-auto"
          >
            <Zap className="mr-2 h-5 w-5" />
            Jetzt kostenlos starten
          </button>
          
          <div className="flex items-center justify-center mt-6 text-slate-400">
            <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
            <span>Keine Registrierung • Sofort einsatzbereit • 100% kostenlos</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Your Invoice</h3>
            <p className="text-slate-400 mb-6">
              Der kostenlose Rechnungsgenerator für professionelle Rechnungen
            </p>
            
            <div className="flex justify-center items-center space-x-6 text-slate-400">
              <div className="flex items-center">
                <Globe className="h-4 w-4 mr-2" />
                <span>Made in Germany</span>
              </div>
              <div className="flex items-center">
                <Shield className="h-4 w-4 mr-2" />
                <span>DSGVO-konform</span>
              </div>
            </div>
            
            <div className="mt-8 pt-8 border-t border-slate-700 text-slate-500 text-sm">
              © 2024 Your Invoice. Alle Rechte vorbehalten.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}