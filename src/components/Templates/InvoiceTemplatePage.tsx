import React, { useState } from 'react'
import { useAuthStore } from '../../store/auth'
import { Save, Palette, Type, Layout, Plus, X } from 'lucide-react'

interface TemplateSettings {
  primaryColor: string
  secondaryColor: string
  fontFamily: string
  fontSize: number
  logoPosition: 'left' | 'center' | 'right'
  showBorder: boolean
  borderColor: string
  headerStyle: 'minimal' | 'classic' | 'modern'
  customFields: Array<{
    id: string
    label: string
    value: string
    position: 'header' | 'footer'
  }>
}

export default function InvoiceTemplatePage() {
  const { profile, updateProfile } = useAuthStore()
  const [settings, setSettings] = useState<TemplateSettings>({
    primaryColor: '#2563eb',
    secondaryColor: '#64748b',
    fontFamily: 'Inter',
    fontSize: 14,
    logoPosition: 'left',
    showBorder: true,
    borderColor: '#e5e7eb',
    headerStyle: 'modern',
    customFields: []
  })
  const [saving, setSaving] = useState(false)

  const addCustomField = () => {
    const newField = {
      id: Date.now().toString(),
      label: '',
      value: '',
      position: 'footer' as const
    }
    setSettings(prev => ({
      ...prev,
      customFields: [...prev.customFields, newField]
    }))
  }

  const updateCustomField = (id: string, field: string, value: string) => {
    setSettings(prev => ({
      ...prev,
      customFields: prev.customFields.map(f => 
        f.id === id ? { ...f, [field]: value } : f
      )
    }))
  }

  const removeCustomField = (id: string) => {
    setSettings(prev => ({
      ...prev,
      customFields: prev.customFields.filter(f => f.id !== id)
    }))
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      await updateProfile({ 
        template_settings: JSON.stringify(settings) 
      })
    } catch (error) {
      console.error('Error saving template settings:', error)
    } finally {
      setSaving(false)
    }
  }

  const presetColors = [
    '#2563eb', '#dc2626', '#059669', '#7c3aed', 
    '#ea580c', '#0891b2', '#be123c', '#4338ca'
  ]

  const fontOptions = [
    'Inter', 'Roboto', 'Open Sans', 'Lato', 
    'Montserrat', 'Source Sans Pro', 'Poppins'
  ]

  return (
    <div className="min-h-screen bg-slate-900 px-6 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-white">Rechnungsvorlage anpassen</h2>
          <p className="mt-2 text-slate-400 text-sm">
            Passen Sie das Design und Layout Ihrer Rechnungen an Ihre Marke an
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Settings Panel */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6 space-y-8">
            {/* Colors */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Palette className="h-5 w-5 mr-2" />
                Farben
              </h4>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Primärfarbe
                  </label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="color"
                      value={settings.primaryColor}
                      onChange={(e) => setSettings(prev => ({ ...prev, primaryColor: e.target.value }))}
                      className="w-12 h-10 border border-slate-600 rounded-md bg-slate-700"
                    />
                    <input
                      type="text"
                      value={settings.primaryColor}
                      onChange={(e) => setSettings(prev => ({ ...prev, primaryColor: e.target.value }))}
                      className="flex-1 px-3 py-2 border border-slate-600 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-700 text-white"
                    />
                  </div>
                  <div className="flex space-x-2 mt-2">
                    {presetColors.map(color => (
                      <button
                        key={color}
                        onClick={() => setSettings(prev => ({ ...prev, primaryColor: color }))}
                        className="w-8 h-8 rounded-md border-2 border-slate-600 hover:border-slate-400 transition-colors"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Sekundärfarbe
                  </label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="color"
                      value={settings.secondaryColor}
                      onChange={(e) => setSettings(prev => ({ ...prev, secondaryColor: e.target.value }))}
                      className="w-12 h-10 border border-slate-600 rounded-md bg-slate-700"
                    />
                    <input
                      type="text"
                      value={settings.secondaryColor}
                      onChange={(e) => setSettings(prev => ({ ...prev, secondaryColor: e.target.value }))}
                      className="flex-1 px-3 py-2 border border-slate-600 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-700 text-white"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Typography */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Type className="h-5 w-5 mr-2" />
                Typografie
              </h4>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Schriftart
                  </label>
                  <select
                    value={settings.fontFamily}
                    onChange={(e) => setSettings(prev => ({ ...prev, fontFamily: e.target.value }))}
                    className="w-full px-3 py-2 border border-slate-600 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-700 text-white"
                  >
                    {fontOptions.map(font => (
                      <option key={font} value={font}>{font}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Schriftgröße
                  </label>
                  <input
                    type="number"
                    min="10"
                    max="20"
                    value={settings.fontSize}
                    onChange={(e) => setSettings(prev => ({ ...prev, fontSize: parseInt(e.target.value) }))}
                    className="w-full px-3 py-2 border border-slate-600 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-700 text-white"
                  />
                </div>
              </div>
            </div>

            {/* Layout */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Layout className="h-5 w-5 mr-2" />
                Layout
              </h4>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Logo-Position
                  </label>
                  <select
                    value={settings.logoPosition}
                    onChange={(e) => setSettings(prev => ({ ...prev, logoPosition: e.target.value as any }))}
                    className="w-full px-3 py-2 border border-slate-600 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-700 text-white"
                  >
                    <option value="left">Links</option>
                    <option value="center">Zentriert</option>
                    <option value="right">Rechts</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Header-Stil
                  </label>
                  <select
                    value={settings.headerStyle}
                    onChange={(e) => setSettings(prev => ({ ...prev, headerStyle: e.target.value as any }))}
                    className="w-full px-3 py-2 border border-slate-600 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-700 text-white"
                  >
                    <option value="minimal">Minimal</option>
                    <option value="classic">Klassisch</option>
                    <option value="modern">Modern</option>
                  </select>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="showBorder"
                    checked={settings.showBorder}
                    onChange={(e) => setSettings(prev => ({ ...prev, showBorder: e.target.checked }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-600 rounded bg-slate-700"
                  />
                  <label htmlFor="showBorder" className="ml-2 block text-sm text-slate-300">
                    Rahmen anzeigen
                  </label>
                </div>
              </div>
            </div>

            {/* Custom Fields */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-lg font-semibold text-white">
                  Benutzerdefinierte Felder
                </h4>
                <button
                  onClick={addCustomField}
                  className="flex items-center px-3 py-2 text-sm bg-slate-600 text-white rounded-md hover:bg-slate-500 transition-colors"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Feld hinzufügen
                </button>
              </div>

              <div className="space-y-3">
                {settings.customFields.map(field => (
                  <div key={field.id} className="grid grid-cols-12 gap-2 items-center">
                    <input
                      type="text"
                      placeholder="Label"
                      value={field.label}
                      onChange={(e) => updateCustomField(field.id, 'label', e.target.value)}
                      className="col-span-4 px-2 py-1 text-sm border border-slate-600 rounded-md bg-slate-700 text-white"
                    />
                    <input
                      type="text"
                      placeholder="Wert"
                      value={field.value}
                      onChange={(e) => updateCustomField(field.id, 'value', e.target.value)}
                      className="col-span-4 px-2 py-1 text-sm border border-slate-600 rounded-md bg-slate-700 text-white"
                    />
                    <select
                      value={field.position}
                      onChange={(e) => updateCustomField(field.id, 'position', e.target.value)}
                      className="col-span-3 px-2 py-1 text-sm border border-slate-600 rounded-md bg-slate-700 text-white"
                    >
                      <option value="header">Header</option>
                      <option value="footer">Footer</option>
                    </select>
                    <button
                      onClick={() => removeCustomField(field.id)}
                      className="col-span-1 p-1 text-slate-400 hover:text-slate-200 transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Save Button */}
            <div className="pt-6 border-t border-slate-700">
              <button
                onClick={handleSave}
                disabled={saving}
                className="w-full flex items-center justify-center px-4 py-3 text-sm font-medium text-white bg-slate-600 border border-transparent rounded-lg hover:bg-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-400 disabled:opacity-50 transition-colors"
              >
                <Save className="h-4 w-4 mr-2" />
                {saving ? 'Speichert...' : 'Vorlage speichern'}
              </button>
            </div>
          </div>

          {/* Preview Panel */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
            <h4 className="text-lg font-semibold text-white mb-4">
              Vorschau
            </h4>
            
            <div 
              className="bg-white p-6 rounded-lg shadow-sm border max-h-[800px] overflow-y-auto"
              style={{ 
                fontFamily: settings.fontFamily,
                fontSize: `${settings.fontSize}px`,
                borderColor: settings.showBorder ? settings.borderColor : 'transparent'
              }}
            >
              {/* Header */}
              <div className={`flex items-center mb-6 ${
                settings.logoPosition === 'center' ? 'justify-center' :
                settings.logoPosition === 'right' ? 'justify-end' : 'justify-start'
              }`}>
                <div className="w-16 h-16 bg-gray-200 rounded-md flex items-center justify-center mr-4">
                  Logo
                </div>
                <div>
                  <h2 className="text-xl font-bold" style={{ color: settings.primaryColor }}>
                    {profile?.company_name || 'Ihr Firmenname'}
                  </h2>
                  {settings.customFields
                    .filter(f => f.position === 'header')
                    .map(field => (
                      <div key={field.id} className="text-sm" style={{ color: settings.secondaryColor }}>
                        <strong>{field.label}:</strong> {field.value}
                      </div>
                    ))
                  }
                </div>
              </div>

              {/* Invoice Title */}
              <div className="text-right mb-6">
                <h1 className="text-2xl font-bold" style={{ color: settings.primaryColor }}>
                  RECHNUNG
                </h1>
                <div className="text-sm" style={{ color: settings.secondaryColor }}>
                  Rechnungsnummer: R-2024-001<br />
                  Datum: {new Date().toLocaleDateString('de-DE')}
                </div>
              </div>

              {/* Sample Content */}
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="font-semibold mb-2" style={{ color: settings.primaryColor }}>
                    Rechnungsempfänger
                  </h3>
                  <div className="text-sm" style={{ color: settings.secondaryColor }}>
                    Musterkunde GmbH<br />
                    Musterstraße 123<br />
                    12345 Musterstadt
                  </div>
                </div>
              </div>

              {/* Sample Table */}
              <table className="w-full mb-6">
                <thead>
                  <tr className="border-b" style={{ borderColor: settings.primaryColor }}>
                    <th className="text-left py-2" style={{ color: settings.primaryColor }}>Beschreibung</th>
                    <th className="text-right py-2" style={{ color: settings.primaryColor }}>Betrag</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-2" style={{ color: settings.secondaryColor }}>Beispiel-Leistung</td>
                    <td className="text-right py-2" style={{ color: settings.secondaryColor }}>€ 100,00</td>
                  </tr>
                </tbody>
              </table>

              {/* Total */}
              <div className="text-right mb-6">
                <div className="text-lg font-bold" style={{ color: settings.primaryColor }}>
                  Gesamtbetrag: € 100,00
                </div>
              </div>

              {/* Footer */}
              {settings.customFields.filter(f => f.position === 'footer').length > 0 && (
                <div className="border-t pt-4" style={{ borderColor: settings.borderColor }}>
                  {settings.customFields
                    .filter(f => f.position === 'footer')
                    .map(field => (
                      <div key={field.id} className="text-sm mb-1" style={{ color: settings.secondaryColor }}>
                        <strong>{field.label}:</strong> {field.value}
                      </div>
                    ))
                  }
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}