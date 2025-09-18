import React from 'react'

interface SEOHeadProps {
  title?: string
  description?: string
  keywords?: string
  canonical?: string
  ogImage?: string
}

export default function SEOHead({ 
  title = "Your Invoice - Kostenloser Rechnungsgenerator | Professionelle Rechnungen in Sekunden",
  description = "🚀 Erstellen Sie professionelle Rechnungen kostenlos in Sekunden! ✅ Kundenverwaltung ✅ PDF-Export ✅ Wiederkehrende Rechnungen ✅ Individuelles Design. Sofort starten!",
  keywords = "rechnung erstellen kostenlos, rechnungsgenerator, invoice generator, rechnungsvorlage, faktura, buchhaltung, freelancer rechnung, selbstständig rechnung, wiederkehrende rechnung, pdf rechnung",
  canonical = "https://your-invoice-vollst-cpfq.bolt.host",
  ogImage = "https://your-invoice-vollst-cpfq.bolt.host/og-image.jpg"
}: SEOHeadProps) {
  
  React.useEffect(() => {
    // Update document title
    document.title = title
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) {
      metaDescription.setAttribute('content', description)
    }
    
    // Update meta keywords
    const metaKeywords = document.querySelector('meta[name="keywords"]')
    if (metaKeywords) {
      metaKeywords.setAttribute('content', keywords)
    }
    
    // Update canonical URL
    let canonicalLink = document.querySelector('link[rel="canonical"]')
    if (!canonicalLink) {
      canonicalLink = document.createElement('link')
      canonicalLink.setAttribute('rel', 'canonical')
      document.head.appendChild(canonicalLink)
    }
    canonicalLink.setAttribute('href', canonical)
    
    // Update Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) {
      ogTitle.setAttribute('content', title)
    }
    
    const ogDescription = document.querySelector('meta[property="og:description"]')
    if (ogDescription) {
      ogDescription.setAttribute('content', description)
    }
    
    const ogImageMeta = document.querySelector('meta[property="og:image"]')
    if (ogImageMeta) {
      ogImageMeta.setAttribute('content', ogImage)
    }
    
    const ogUrl = document.querySelector('meta[property="og:url"]')
    if (ogUrl) {
      ogUrl.setAttribute('content', canonical)
    }
    
    // Update Twitter Card tags
    const twitterTitle = document.querySelector('meta[name="twitter:title"]')
    if (twitterTitle) {
      twitterTitle.setAttribute('content', title)
    }
    
    const twitterDescription = document.querySelector('meta[name="twitter:description"]')
    if (twitterDescription) {
      twitterDescription.setAttribute('content', description)
    }
    
    const twitterImage = document.querySelector('meta[name="twitter:image"]')
    if (twitterImage) {
      twitterImage.setAttribute('content', ogImage)
    }
    
  }, [title, description, keywords, canonical, ogImage])
  
  return null // This component doesn't render anything
}