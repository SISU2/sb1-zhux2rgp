import React, { useEffect } from 'react'
import { useAppStore } from '../../store/app'
import { useAuthStore } from '../../store/auth'
import { X, Download, Edit2 } from 'lucide-react'
import { format } from 'date-fns'
import { de } from 'date-fns/locale'
import jsPDF from 'jspdf'

interface InvoiceViewProps {
  isOpen: boolean
  onClose: () => void
  invoice?: any
}

export default function InvoiceView({ isOpen, onClose, invoice }: InvoiceViewProps) {
  const { currentInvoice, loadInvoice } = useAppStore()
  const { profile } = useAuthStore()

  useEffect(() => {
    if (invoice?.id && isOpen) {
      loadInvoice(invoice.id)
    }
  }, [invoice?.id, isOpen, loadInvoice])

  if (!isOpen || !invoice) return null

  const invoiceData = currentInvoice || invoice

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'sent': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'overdue': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'paid': return 'Bezahlt'
      case 'sent': return 'Versendet'
      case 'overdue': return 'Überfällig'
      default: return 'Entwurf'
    }
  }

  const exportToPDF = () => {
    const pdf = new jsPDF()
    
    // Company Logo
    if (profile?.logo_url) {
      // In a real implementation, you'd load the logo image and add it
      // pdf.addImage(logoImage, 'PNG', 20, 20, 50, 30)
    }

    // Company Info
    pdf.setFontSize(16)
    pdf.setFont('helvetica', 'bold')
    pdf.text(profile?.company_name || 'Your Invoice', 20, profile?.logo_url ? 60 : 30)
    
    // Invoice Title
    pdf.setFontSize(24)
    pdf.setFont('helvetica', 'bold')
    pdf.text('RECHNUNG', 120, 40)
    
    // Invoice Details
    pdf.setFontSize(12)
    pdf.setFont('helvetica', 'normal')
    pdf.text(`Rechnungsnummer: ${invoiceData.invoice_number}`, 120, 55)
    pdf.text(`Datum: ${format(new Date(invoiceData.date), 'dd.MM.yyyy', { locale: de })}`, 120, 70)
    
    if (invoiceData.due_date) {
      pdf.text(`Fällig: ${format(new Date(invoiceData.due_date), 'dd.MM.yyyy', { locale: de })}`, 120, 85)
    }
    
    // Client Info
    pdf.setFont('helvetica', 'bold')
    pdf.text('Rechnungsempfänger:', 20, 100)
    pdf.setFont('helvetica', 'normal')
    
    let yPos = 115
    pdf.text(invoiceData.client?.name || '', 20, yPos)
    
    if (invoiceData.client?.email) {
      yPos += 15
      pdf.text(invoiceData.client.email, 20, yPos)
    }
    
    if (invoiceData.client?.address) {
      const addressLines = invoiceData.client.address.split('\n')
      addressLines.forEach((line: string) => {
        yPos += 15
        pdf.text(line, 20, yPos)
      })
    }
    
    // Items Table
    yPos += 40
    pdf.setFont('helvetica', 'bold')
    pdf.text('Pos.', 20, yPos)
    pdf.text('Beschreibung', 40, yPos)
    pdf.text('Menge', 120, yPos)
    pdf.text('Einzelpreis', 140, yPos)
    pdf.text('Gesamt', 170, yPos)
    
    pdf.line(20, yPos + 5, 190, yPos + 5)
    
    yPos += 20
    pdf.setFont('helvetica', 'normal')
    
    invoiceData.items?.forEach((item: any, index: number) => {
      pdf.text((index + 1).toString(), 20, yPos)
      pdf.text(item.description, 40, yPos)
      pdf.text(item.quantity.toString(), 120, yPos)
      pdf.text(formatCurrency(item.unit_price), 140, yPos)
      pdf.text(formatCurrency(item.total), 170, yPos)
      yPos += 15
    })
    
    // Total
    yPos += 10
    pdf.line(120, yPos, 190, yPos)
    yPos += 15
    pdf.setFont('helvetica', 'bold')
    pdf.text('Gesamtbetrag:', 120, yPos)
    pdf.text(formatCurrency(invoiceData.total), 170, yPos)
    
    pdf.save(`Rechnung_${invoiceData.invoice_number}.pdf`)
  }

  return (
    <div className="fixed top-16 left-0 right-0 bottom-0 bg-white dark:bg-gray-900 flex items-start justify-center z-50 p-4 pt-8 overflow-y-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full my-8">
        <div className="flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Rechnung {invoiceData.invoice_number}
          </h3>
          <div className="flex items-center space-x-4">
            <button
              onClick={exportToPDF}
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
            >
              <Download className="h-4 w-4 mr-2" />
              PDF Export
            </button>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-8">
          {/* Invoice Header */}
          <div className="flex justify-between items-start">
            <div>
              {profile?.logo_url && (
                <img
                  src={profile.logo_url}
                  alt="Firmenlogo"
                  className="h-16 w-auto mb-4"
                />
              )}
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {profile?.company_name || 'Your Invoice'}
              </h2>
            </div>
            
            <div className="text-right">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                RECHNUNG
              </h1>
              <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(invoiceData.status)}`}>
                {getStatusText(invoiceData.status)}
              </span>
            </div>
          </div>

          {/* Invoice Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Rechnungsempfänger
              </h3>
              <div className="space-y-1 text-gray-600 dark:text-gray-400">
                <p className="font-medium text-gray-900 dark:text-white">
                  {invoiceData.client?.name}
                </p>
                {invoiceData.client?.email && (
                  <p>{invoiceData.client.email}</p>
                )}
                {invoiceData.client?.address && (
                  <p className="whitespace-pre-line">{invoiceData.client.address}</p>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Rechnungsdetails
              </h3>
              <div className="space-y-2 text-gray-600 dark:text-gray-400">
                <div className="flex justify-between">
                  <span>Rechnungsnummer:</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {invoiceData.invoice_number}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Rechnungsdatum:</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {format(new Date(invoiceData.date), 'dd.MM.yyyy', { locale: de })}
                  </span>
                </div>
                {invoiceData.due_date && (
                  <div className="flex justify-between">
                    <span>Fälligkeitsdatum:</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {format(new Date(invoiceData.due_date), 'dd.MM.yyyy', { locale: de })}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Invoice Items */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Rechnungspositionen
            </h3>
            
            <div className="overflow-x-auto">
              <table className="w-full border border-gray-200 dark:border-gray-700 rounded-lg">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Pos.
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Beschreibung
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Menge
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Einzelpreis
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Gesamt
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {invoiceData.items?.map((item: any, index: number) => (
                    <tr key={item.id || index}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                        {index + 1}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
                        {item.description}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-900 dark:text-white">
                        {item.quantity}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900 dark:text-white">
                        {formatCurrency(item.unit_price)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-medium text-gray-900 dark:text-white">
                        {formatCurrency(item.total)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 flex justify-end">
              <div className="w-64">
                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                  <div className="flex justify-between items-center text-lg font-bold text-gray-900 dark:text-white">
                    <span>Gesamtbetrag:</span>
                    <span>{formatCurrency(invoiceData.total)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}