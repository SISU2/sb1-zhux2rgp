import React, { useState, useEffect } from 'react'
import { useAppStore } from '../../store/app'
import { X, Save, Repeat, Calendar, Plus, Trash2 } from 'lucide-react'
import { format, addMonths, addDays, addWeeks } from 'date-fns'

interface RecurringInvoiceModalProps {
  isOpen: boolean
  onClose: () => void
}

type RecurrenceType = 'weekly' | 'monthly' | 'quarterly' | 'yearly'

export default function RecurringInvoiceModal({ isOpen, onClose }: RecurringInvoiceModalProps) {
  const [clientId, setClientId] = useState('')
  const [invoiceNumberPrefix, setInvoiceNumberPrefix] = useState('R-')
  const [recurrenceType, setRecurrenceType] = useState<RecurrenceType>('monthly')
  const [startDate, setStartDate] = useState(format(new Date(), 'yyyy-MM-dd'))
  const [endDate, setEndDate] = useState('')
  const [maxInvoices, setMaxInvoices] = useState(12)
  const [items, setItems] = useState([
    { description: '', quantity: 1, unit_price: 0 }
  ])
  const [loading, setLoading] = useState(false)

  const { clients, createInvoice, addInvoiceItem } = useAppStore()

  useEffect(() => {
    if (!isOpen) {
      // Reset form when modal closes
      setClientId('')
      setInvoiceNumberPrefix('R-')
      setRecurrenceType('monthly')
      setStartDate(format(new Date(), 'yyyy-MM-dd'))
      setEndDate('')
      setMaxInvoices(12)
      setItems([{ description: '', quantity: 1, unit_price: 0 }])
    }
  }, [isOpen])

  if (!isOpen) return null

  const addItem = () => {
    setItems([...items, { description: '', quantity: 1, unit_price: 0 }])
  }

  const removeItem = (index: number) => {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== index))
    }
  }

  const updateItem = (index: number, field: string, value: any) => {
    const newItems = [...items]
    newItems[index] = { ...newItems[index], [field]: value }
    setItems(newItems)
  }

  const getNextDate = (currentDate: Date, type: RecurrenceType): Date => {
    switch (type) {
      case 'weekly':
        return addWeeks(currentDate, 1)
      case 'monthly':
        return addMonths(currentDate, 1)
      case 'quarterly':
        return addMonths(currentDate, 3)
      case 'yearly':
        return addMonths(currentDate, 12)
      default:
        return addMonths(currentDate, 1)
    }
  }

  const generateInvoiceDates = (): Date[] => {
    const dates: Date[] = []
    let currentDate = new Date(startDate)
    const endDateObj = endDate ? new Date(endDate) : null
    
    for (let i = 0; i < maxInvoices; i++) {
      if (endDateObj && currentDate > endDateObj) break
      
      dates.push(new Date(currentDate))
      currentDate = getNextDate(currentDate, recurrenceType)
    }
    
    return dates
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!clientId || items.every(item => !item.description.trim())) return

    setLoading(true)

    try {
      const invoiceDates = generateInvoiceDates()
      
      for (let i = 0; i < invoiceDates.length; i++) {
        const invoiceDate = invoiceDates[i]
        const invoiceNumber = `${invoiceNumberPrefix}${format(invoiceDate, 'yyyyMM')}-${String(i + 1).padStart(2, '0')}`
        
        // Create invoice
        const invoiceId = await createInvoice({
          client_id: clientId,
          invoice_number: invoiceNumber,
          date: format(invoiceDate, 'yyyy-MM-dd'),
          due_date: format(addDays(invoiceDate, 30), 'yyyy-MM-dd'), // 30 days payment term
          status: 'draft'
        })

        if (invoiceId) {
          // Add items to invoice
          for (const item of items.filter(item => item.description.trim())) {
            await addInvoiceItem(invoiceId, {
              description: item.description,
              quantity: item.quantity,
              unit_price: item.unit_price
            })
          }
        }
      }

      onClose()
    } catch (error) {
      console.error('Error creating recurring invoices:', error)
    } finally {
      setLoading(false)
    }
  }

  const previewDates = generateInvoiceDates().slice(0, 5) // Show first 5 dates as preview

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount)
  }

  const getTotalAmount = () => {
    return items.reduce((sum, item) => sum + (item.quantity * item.unit_price), 0)
  }

  return (
    <div className="fixed top-16 left-0 right-0 bottom-0 bg-white dark:bg-gray-900 flex items-start justify-center z-50 p-4 pt-8 overflow-y-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full my-8">
        <div className="flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <Repeat className="h-6 w-6 text-green-600 mr-3" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Wiederkehrende Rechnung erstellen
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Basic Settings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Kunde *
              </label>
              <select
                required
                value={clientId}
                onChange={(e) => setClientId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              >
                <option value="">Kunde auswählen</option>
                {clients.map((client) => (
                  <option key={client.id} value={client.id}>
                    {client.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Rechnungsnummer-Präfix
              </label>
              <input
                type="text"
                value={invoiceNumberPrefix}
                onChange={(e) => setInvoiceNumberPrefix(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="R-"
              />
            </div>
          </div>

          {/* Recurrence Settings */}
          <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Wiederholungseinstellungen
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Wiederholung
                </label>
                <select
                  value={recurrenceType}
                  onChange={(e) => setRecurrenceType(e.target.value as RecurrenceType)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                >
                  <option value="weekly">Wöchentlich</option>
                  <option value="monthly">Monatlich</option>
                  <option value="quarterly">Quartalsweise</option>
                  <option value="yearly">Jährlich</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Startdatum *
                </label>
                <input
                  type="date"
                  required
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Enddatum (optional)
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Max. Anzahl Rechnungen
                </label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={maxInvoices}
                  onChange={(e) => setMaxInvoices(parseInt(e.target.value) || 1)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                />
              </div>
            </div>

            {/* Preview */}
            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <div className="flex items-center mb-2">
                <Calendar className="h-4 w-4 text-blue-600 dark:text-blue-400 mr-2" />
                <span className="text-sm font-medium text-blue-800 dark:text-blue-300">
                  Vorschau der ersten Rechnungsdaten:
                </span>
              </div>
              <div className="text-sm text-blue-700 dark:text-blue-300">
                {previewDates.map((date, index) => (
                  <span key={index}>
                    {format(date, 'dd.MM.yyyy')}
                    {index < previewDates.length - 1 && ', '}
                  </span>
                ))}
                {generateInvoiceDates().length > 5 && (
                  <span className="text-blue-600 dark:text-blue-400">
                    ... und {generateInvoiceDates().length - 5} weitere
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Invoice Items */}
          <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                Rechnungspositionen
              </h4>
              <button
                type="button"
                onClick={addItem}
                className="flex items-center px-3 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                <Plus className="h-4 w-4 mr-2" />
                Position hinzufügen
              </button>
            </div>

            <div className="space-y-4">
              {items.map((item, index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="md:col-span-6">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Beschreibung
                    </label>
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) => updateItem(index, 'description', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white"
                      placeholder="Leistung oder Produkt"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Menge
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.quantity}
                      onChange={(e) => updateItem(index, 'quantity', parseFloat(e.target.value) || 0)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Einzelpreis
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.unit_price}
                      onChange={(e) => updateItem(index, 'unit_price', parseFloat(e.target.value) || 0)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white"
                    />
                  </div>

                  <div className="md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Gesamt
                    </label>
                    <div className="px-3 py-2 bg-gray-100 dark:bg-gray-600 rounded-md text-sm font-medium text-gray-900 dark:text-white">
                      {formatCurrency(item.quantity * item.unit_price)}
                    </div>
                  </div>

                  <div className="md:col-span-1 flex items-end">
                    <button
                      type="button"
                      onClick={() => removeItem(index)}
                      disabled={items.length === 1}
                      className="p-2 text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex justify-end">
                <div className="text-right">
                  <div className="text-lg font-semibold text-gray-900 dark:text-white">
                    Gesamtbetrag pro Rechnung: {formatCurrency(getTotalAmount())}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Gesamtvolumen ({generateInvoiceDates().length} Rechnungen): {formatCurrency(getTotalAmount() * generateInvoiceDates().length)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200 dark:border-gray-700">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
            >
              Abbrechen
            </button>
            <button
              type="submit"
              disabled={loading || !clientId || items.every(item => !item.description.trim())}
              className="flex items-center px-4 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 transition-colors"
            >
              <Repeat className="h-4 w-4 mr-2" />
              {loading ? 'Erstellt Rechnungen...' : `${generateInvoiceDates().length} Rechnungen erstellen`}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}