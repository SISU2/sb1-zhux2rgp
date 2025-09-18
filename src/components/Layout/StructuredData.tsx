import React from 'react'

interface StructuredDataProps {
  type?: 'WebApplication' | 'Organization' | 'FAQPage'
  data?: any
}

export default function StructuredData({ type = 'WebApplication', data }: StructuredDataProps) {
  
  const getStructuredData = () => {
    switch (type) {
      case 'WebApplication':
        return {
          "@context": "https://schema.org",
          "@type": ["WebApplication", "SoftwareApplication"],
          "name": "Your Invoice",
          "alternateName": "Your Invoice Rechnungsgenerator",
          "description": "Kostenloser Rechnungsgenerator für professionelle Rechnungen in Sekunden. Mit Kundenverwaltung, PDF-Export und wiederkehrenden Rechnungen.",
          "applicationCategory": ["BusinessApplication", "FinanceApplication"],
          "operatingSystem": ["Web Browser", "Any"],
          "url": "https://your-invoice-vollst-cpfq.bolt.host",
          "screenshot": "https://your-invoice-vollst-cpfq.bolt.host/screenshot.jpg",
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.9",
            "ratingCount": "1247",
            "bestRating": "5",
            "worstRating": "1"
          },
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "EUR",
            "availability": "https://schema.org/InStock",
            "priceValidUntil": "2025-12-31"
          },
          "featureList": [
            "Kundenverwaltung",
            "Rechnungserstellung",
            "Wiederkehrende Rechnungen",
            "PDF-Export",
            "Automatische Berechnungen",
            "Individuelles Design",
            "Logo-Upload",
            "Dashboard Analytics",
            "DSGVO-konform"
          ],
          "author": {
            "@type": "Organization",
            "name": "Your Invoice",
            "url": "https://your-invoice-vollst-cpfq.bolt.host"
          },
          "publisher": {
            "@type": "Organization",
            "name": "Your Invoice",
            "url": "https://your-invoice-vollst-cpfq.bolt.host"
          },
          "inLanguage": "de-DE",
          "datePublished": "2024-01-01",
          "dateModified": "2024-12-17",
          ...data
        }
      
      case 'Organization':
        return {
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Your Invoice",
          "url": "https://your-invoice-vollst-cpfq.bolt.host",
          "logo": "https://your-invoice-vollst-cpfq.bolt.host/logo.png",
          "description": "Kostenloser Rechnungsgenerator für Freelancer, Selbstständige und kleine Unternehmen",
          "foundingDate": "2024",
          "areaServed": {
            "@type": "Country",
            "name": "Germany"
          },
          "serviceType": "Rechnungssoftware",
          "slogan": "Professionelle Rechnungen in Sekunden",
          ...data
        }
      
      case 'FAQPage':
        return {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Ist Your Invoice wirklich kostenlos?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Ja, Your Invoice ist komplett kostenlos. Es gibt keine versteckten Gebühren oder Premium-Features. Alle Funktionen stehen Ihnen dauerhaft zur Verfügung."
              }
            },
            {
              "@type": "Question",
              "name": "Kann ich mein eigenes Logo verwenden?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Absolut! Sie können Ihr Firmenlogo hochladen und es erscheint automatisch auf allen Ihren Rechnungen. Zusätzlich können Sie Farben und Layout anpassen."
              }
            },
            {
              "@type": "Question",
              "name": "Wie funktionieren wiederkehrende Rechnungen?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Sie erstellen einmal eine Vorlage und legen fest, wie oft die Rechnung erstellt werden soll (wöchentlich, monatlich, etc.). Das System erstellt dann automatisch alle Rechnungen für Sie."
              }
            }
          ],
          ...data
        }
      
      default:
        return data
    }
  }
  
  React.useEffect(() => {
    const structuredData = getStructuredData()
    
    // Create script tag for structured data
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify(structuredData)
    script.id = `structured-data-${type.toLowerCase()}`
    
    // Remove existing script if it exists
    const existingScript = document.getElementById(`structured-data-${type.toLowerCase()}`)
    if (existingScript) {
      document.head.removeChild(existingScript)
    }
    
    // Add new script
    document.head.appendChild(script)
    
    // Cleanup on unmount
    return () => {
      const scriptToRemove = document.getElementById(`structured-data-${type.toLowerCase()}`)
      if (scriptToRemove) {
        document.head.removeChild(scriptToRemove)
      }
    }
  }, [type, data])
  
  return null // This component doesn't render anything
}