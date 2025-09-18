import React, { useState, useEffect } from 'react'
import { useAppStore } from '../../store/app'
import { Plus, Edit2, Eye, Trash2, Search, Filter, SortAsc, SortDesc, Repeat } from 'lucide-react'
import { format } from 'date-fns'
import { de } from 'date-fns/locale'
import InvoiceModal from './InvoiceModal'
import InvoiceView from './InvoiceView'
import RecurringInvoiceModal from './RecurringInvoiceModal'

type SortField = 'invoice_number' | 'date' | 'due_date' | 'total' | 'client_name' | 'status'
type SortOrder = 'asc' | 'desc'

export default function InvoiceList() {
  const { invoices, loadInvoices, deleteInvoice } = useAppStore()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [clientFilter, setClientFilter] = useState('')
  const [dateFromFilter, setDateFromFilter] = useState('')
  const [dateToFilter, setDateToFilter] = useState('')
  const [amountFromFilter, setAmountFromFilter] = useState('')
  const [amountToFilter, setAmountToFilter] = useState('')
  const [sortField, setSortField] = useState<SortField>('date')
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc')
  const [showFilters, setShowFilters] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [showView, setShowView] = useState(false)
  const [editingInvoice, setEditingInvoice] = useState(null)
  const [viewingInvoice, setViewingInvoice] = useState(null)
  const [showRecurringModal, setShowRecurringModal] = useState(false)

  useEffect(() => {
    loadInvoices()
  }, [loadInvoices])

  const filteredAndSortedInvoices = invoices
    .filter(invoice => {
      const matchesSearch = 
        invoice.invoice_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
        invoice.client?.name.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesStatus = !statusFilter || invoice.status === statusFilter
      const matchesClient = !clientFilter || invoice.client?.name.toLowerCase().includes(clientFilter.toLowerCase())
      
      const matchesDateFrom = !dateFromFilter || new Date(invoice.date) >= new Date(dateFromFilter)
      const matchesDateTo = !dateToFilter || new Date(invoice.date) <= new Date(dateToFilter)
      
      const matchesAmountFrom = !amountFromFilter || invoice.total >= parseFloat(amountFromFilter)
      const matchesAmountTo = !amountToFilter || invoice.total <= parseFloat(amountToFilter)

      return matchesSearch && matchesStatus && matchesClient && 
             matchesDateFrom && matchesDateTo && matchesAmountFrom && matchesAmountTo
    })
    .sort((a, b) => {
      let aValue: string | number | Date
      let bValue: string | number | Date
      
      switch (sortField) {
        case 'invoice_number':
          aValue = a.invoice_number.toLowerCase()
          bValue = b.invoice_number.toLowerCase()
          break
        case 'date':
          aValue = new Date(a.date)
          bValue = new Date(b.date)
          break
        case 'due_date':
          aValue = a.due_date ? new Date(a.due_date) : new Date(0)
          bValue = b.due_date ? new Date(b.due_date) : new Date(0)
          break
        case 'total':
          aValue = a.total
          bValue = b.total
          break
        case 'client_name':
          aValue = (a.client?.name || '').toLowerCase()
          bValue = (b.client?.name || '').toLowerCase()
          break
        case 'status':
          aValue = a.status
          bValue = b.status
          break
        default:
          return 0
      }
      
      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1
      return 0
    })

  const uniqueClients = Array.from(new Set(invoices.map(inv => inv.client?.name).filter(Boolean)))

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortOrder('asc')
    }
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

  const handleEdit = (invoice: any) => {
    setEditingInvoice(invoice)
    setShowModal(true)
  }

  const handleView = (invoice: any) => {
    setViewingInvoice(invoice)
    setShowView(true)
  }

  const handleDelete = async (id: string) => {
    if (confirm('Sind Sie sicher, dass Sie diese Rechnung löschen möchten?')) {
      await deleteInvoice(id)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="flex flex-col sm:flex-row gap-4 flex-1 max-w-4xl">
          <div className="relative flex-1 max-w-lg">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechnungen suchen..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-3 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 backdrop-blur-sm"
            />
          </div>
          
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Alle Status</option>
            <option value="draft">Entwurf</option>
            <option value="sent">Versendet</option>
            <option value="paid">Bezahlt</option>
            <option value="overdue">Überfällig</option>
          </select>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center px-4 py-3 border rounded-xl transition-colors ${
              showFilters 
                ? 'bg-blue-500/20 border-blue-500/50 text-blue-400'
                : 'border-slate-700 text-slate-300 hover:bg-slate-800/50 hover:text-white'
            }`}
          >
            <Filter className="h-4 w-4 mr-2" />
            Erweiterte Filter
          </button>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => setShowRecurringModal(true)}
            className="flex items-center px-3 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-500 transition-colors text-sm"
          >
            <Repeat className="h-5 w-5 mr-2" />
            Wiederkehrend
          </button>
          <button
            onClick={() => {
              setEditingInvoice(null)
              setShowModal(true)
            }}
            className="flex items-center px-3 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-500 transition-colors text-sm"
          >
            <Plus className="h-5 w-5 mr-2" />
            Rechnung
          </button>
        </div>
      </div>

      {showFilters && (
        <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700/50">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Kunde
              </label>
              <select
                value={clientFilter}
                onChange={(e) => setClientFilter(e.target.value)}
                className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Alle Kunden</option>
                {uniqueClients.map(client => (
                  <option key={client} value={client}>{client}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Datum von
              </label>
              <input
                type="date"
                value={dateFromFilter}
                onChange={(e) => setDateFromFilter(e.target.value)}
                className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Datum bis
              </label>
              <input
                type="date"
                value={dateToFilter}
                onChange={(e) => setDateToFilter(e.target.value)}
                className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Sortieren nach
              </label>
              <select
                value={sortField}
                onChange={(e) => setSortField(e.target.value as SortField)}
                className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="date">Datum</option>
                <option value="invoice_number">Rechnungsnummer</option>
                <option value="client_name">Kunde</option>
                <option value="total">Betrag</option>
                <option value="due_date">Fälligkeitsdatum</option>
                <option value="status">Status</option>
              </select>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Betrag von (€)
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={amountFromFilter}
                onChange={(e) => setAmountFromFilter(e.target.value)}
                className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="0.00"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Betrag bis (€)
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={amountToFilter}
                onChange={(e) => setAmountToFilter(e.target.value)}
                className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="999999.99"
              />
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="flex items-center px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg hover:bg-slate-600 transition-colors text-white"
            >
              {sortOrder === 'asc' ? (
                <>
                  <SortAsc className="h-4 w-4 mr-2" />
                  Aufsteigend
                </>
              ) : (
                <>
                  <SortDesc className="h-4 w-4 mr-2" />
                  Absteigend
                </>
              )}
            </button>
            
            <button
              onClick={() => {
                setSearchTerm('')
                setStatusFilter('')
                setClientFilter('')
                setDateFromFilter('')
                setDateToFilter('')
                setAmountFromFilter('')
                setAmountToFilter('')
                setSortField('date')
                setSortOrder('desc')
              }}
              className="px-4 py-2 text-sm text-slate-400 hover:text-white transition-colors"
            >
              Alle Filter zurücksetzen
            </button>
          </div>
        </div>
      )}

      {filteredAndSortedInvoices.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto bg-slate-800/50 rounded-xl flex items-center justify-center mb-4">
            <Plus className="h-8 w-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-medium text-white mb-2">
            {searchTerm || statusFilter ? 'Keine Rechnungen gefunden' : 'Noch keine Rechnungen'}
          </h3>
          <p className="text-slate-400 mb-4">
            {searchTerm || statusFilter
              ? 'Versuchen Sie andere Suchkriterien'
              : 'Erstellen Sie Ihre erste Rechnung'
            }
          </p>
          {!searchTerm && !statusFilter && (
            <button
              onClick={() => {
                setEditingInvoice(null)
                setShowModal(true)
              }}
              className="inline-flex items-center px-6 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors shadow-lg"
            >
              <Plus className="h-5 w-5 mr-2" />
              Erste Rechnung erstellen
            </button>
          )}
        </div>
      ) : (
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 overflow-hidden">
          <table className="min-w-full divide-y divide-slate-700">
            <thead className="bg-slate-900/50">
              <tr>
                <th 
                  className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider cursor-pointer hover:bg-slate-800/50 transition-colors"
                  onClick={() => toggleSort('invoice_number')}
                >
                  <div className="flex items-center">
                    Rechnung
                    {sortField === 'invoice_number' && (
                      sortOrder === 'asc' ? <SortAsc className="h-3 w-3 ml-1" /> : <SortDesc className="h-3 w-3 ml-1" />
                    )}
                  </div>
                </th>
                <th 
                  className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider cursor-pointer hover:bg-slate-800/50 transition-colors"
                  onClick={() => toggleSort('client_name')}
                >
                  <div className="flex items-center">
                    Kunde
                    {sortField === 'client_name' && (
                      sortOrder === 'asc' ? <SortAsc className="h-3 w-3 ml-1" /> : <SortDesc className="h-3 w-3 ml-1" />
                    )}
                  </div>
                </th>
                <th 
                  className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider cursor-pointer hover:bg-slate-800/50 transition-colors"
                  onClick={() => toggleSort('date')}
                >
                  <div className="flex items-center">
                    Datum
                    {sortField === 'date' && (
                      sortOrder === 'asc' ? <SortAsc className="h-3 w-3 ml-1" /> : <SortDesc className="h-3 w-3 ml-1" />
                    )}
                  </div>
                </th>
                <th 
                  className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider cursor-pointer hover:bg-slate-800/50 transition-colors"
                  onClick={() => toggleSort('total')}
                >
                  <div className="flex items-center">
                    Betrag
                    {sortField === 'total' && (
                      sortOrder === 'asc' ? <SortAsc className="h-3 w-3 ml-1" /> : <SortDesc className="h-3 w-3 ml-1" />
                    )}
                  </div>
                </th>
                <th 
                  className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider cursor-pointer hover:bg-slate-800/50 transition-colors"
                  onClick={() => toggleSort('status')}
                >
                  <div className="flex items-center">
                    Status
                    {sortField === 'status' && (
                      sortOrder === 'asc' ? <SortAsc className="h-3 w-3 ml-1" /> : <SortDesc className="h-3 w-3 ml-1" />
                    )}
                  </div>
                </th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Aktionen
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {filteredAndSortedInvoices.map((invoice) => (
                <tr key={invoice.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-semibold text-white">
                      #{invoice.invoice_number}
                    </div>
                    {invoice.due_date && (
                      <div className="text-xs text-slate-400">
                        Fällig: {format(new Date(invoice.due_date), 'dd.MM.yyyy', { locale: de })}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-white font-medium">
                      {invoice.client?.name || 'Kein Kunde'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-400">
                    {format(new Date(invoice.date), 'dd.MM.yyyy', { locale: de })}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-white">
                    {formatCurrency(invoice.total)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${
                      invoice.status === 'paid' ? 'bg-emerald-500/20 text-emerald-400' :
                      invoice.status === 'sent' ? 'bg-blue-500/20 text-blue-400' :
                      invoice.status === 'overdue' ? 'bg-rose-500/20 text-rose-400' :
                      'bg-slate-500/20 text-slate-400'
                    }`}>
                      {getStatusText(invoice.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                    <div className="flex items-center justify-end space-x-3">
                      <button
                        onClick={() => handleView(invoice)}
                        className="p-2 text-slate-400 hover:text-white transition-colors hover:bg-slate-700 rounded-lg"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleEdit(invoice)}
                        className="p-2 text-slate-400 hover:text-white transition-colors hover:bg-slate-700 rounded-lg"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(invoice.id)}
                        className="p-2 text-slate-400 hover:text-slate-200 transition-colors hover:bg-slate-700 rounded-lg"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <InvoiceModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false)
          setEditingInvoice(null)
        }}
        invoice={editingInvoice}
      />

      <InvoiceView
        isOpen={showView}
        onClose={() => {
          setShowView(false)
          setViewingInvoice(null)
        }}
        invoice={viewingInvoice}
      />

      <RecurringInvoiceModal
        isOpen={showRecurringModal}
        onClose={() => setShowRecurringModal(false)}
      />
    </div>
  )
}