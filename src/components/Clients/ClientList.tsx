import React, { useState, useEffect } from 'react'
import { useAppStore } from '../../store/app'
import { Plus, Edit2, Trash2, Mail, MapPin, Search, Filter, SortAsc, SortDesc } from 'lucide-react'
import ClientModal from './ClientModal'

type SortField = 'name' | 'email' | 'created_at'
type SortOrder = 'asc' | 'desc'

export default function ClientList() {
  const { clients, loadClients, deleteClient } = useAppStore()
  const [searchTerm, setSearchTerm] = useState('')
  const [sortField, setSortField] = useState<SortField>('name')
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc')
  const [showFilters, setShowFilters] = useState(false)
  const [dateFilter, setDateFilter] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingClient, setEditingClient] = useState(null)

  useEffect(() => {
    loadClients()
  }, [loadClients])

  const filteredAndSortedClients = clients
    .filter(client => {
      const matchesSearch = 
        client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.email?.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesDate = !dateFilter || 
        new Date(client.created_at).toISOString().split('T')[0] >= dateFilter
      
      return matchesSearch && matchesDate
    })
    .sort((a, b) => {
      let aValue: string | Date
      let bValue: string | Date
      
      switch (sortField) {
        case 'name':
          aValue = a.name.toLowerCase()
          bValue = b.name.toLowerCase()
          break
        case 'email':
          aValue = (a.email || '').toLowerCase()
          bValue = (b.email || '').toLowerCase()
          break
        case 'created_at':
          aValue = new Date(a.created_at)
          bValue = new Date(b.created_at)
          break
        default:
          return 0
      }
      
      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1
      return 0
    })

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortOrder('asc')
    }
  }

  const handleEdit = (client: any) => {
    setEditingClient(client)
    setShowModal(true)
  }

  const handleDelete = async (id: string) => {
    if (confirm('Sind Sie sicher, dass Sie diesen Kunden löschen möchten?')) {
      await deleteClient(id)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="flex flex-col sm:flex-row gap-4 flex-1">
          <div className="relative flex-1 max-w-lg">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Kunden suchen..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm font-medium backdrop-blur-sm"
            />
          </div>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center px-4 py-3 border rounded-xl transition-colors font-medium ${
              showFilters 
                ? 'bg-blue-500/20 border-blue-500/50 text-blue-400'
                : 'border-slate-700 text-slate-300 hover:bg-slate-800/50 hover:text-white'
            }`}
          >
            <Filter className="h-4 w-4 mr-2" />
            <span className="text-sm">Filter</span>
          </button>
        </div>
        
        <button
          onClick={() => {
            setEditingClient(null)
            setShowModal(true)
          }}
          className="flex items-center px-3 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-500 transition-colors text-sm"
        >
          <Plus className="h-5 w-5 mr-2" />
          Neuer Kunde
        </button>
      </div>

      {showFilters && (
        <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700/50">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Erstellt ab
              </label>
              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Sortieren nach
              </label>
              <select
                value={sortField}
                onChange={(e) => setSortField(e.target.value as SortField)}
                className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="name">Name</option>
                <option value="email">E-Mail</option>
                <option value="created_at">Erstellungsdatum</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Reihenfolge
              </label>
              <button
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                className="flex items-center px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg hover:bg-slate-600 transition-colors text-white font-medium"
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
            </div>
          </div>
          
          <div className="mt-4 flex justify-end">
            <button
              onClick={() => {
                setSearchTerm('')
                setDateFilter('')
                setSortField('name')
                setSortOrder('asc')
              }}
              className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-white transition-colors"
            >
              Filter zurücksetzen
            </button>
          </div>
        </div>
      )}

      {filteredAndSortedClients.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-20 h-20 mx-auto bg-slate-800/50 rounded-xl flex items-center justify-center mb-6">
            <Plus className="h-8 w-8 text-slate-400" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-3">
            {searchTerm ? 'Keine Kunden gefunden' : 'Noch keine Kunden'}
          </h3>
          <p className="text-slate-400 mb-6 text-sm">
            {searchTerm 
              ? 'Versuchen Sie einen anderen Suchbegriff'
              : 'Fügen Sie Ihren ersten Kunden hinzu, um Rechnungen zu erstellen'
            }
          </p>
          {!searchTerm && (
            <button
              onClick={() => {
                setEditingClient(null)
                setShowModal(true)
              }}
              className="inline-flex items-center px-3 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-500 transition-colors text-sm"
            >
              <Plus className="h-5 w-5 mr-2" />
              Neuer Kunde
            </button>
          )}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredAndSortedClients.map((client) => (
            <div
              key={client.id}
              className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700/50 hover:bg-slate-800/70 transition-all duration-200 hover:border-slate-600"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-semibold text-white">
                  {client.name}
                </h3>
                <div className="flex space-x-1">
                  <button
                    onClick={() => handleEdit(client)}
                    className="p-2 text-slate-400 hover:text-blue-400 transition-colors hover:bg-blue-500/20 rounded-lg"
                  >
                    <Edit2 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(client.id)}
                    className="p-2 text-slate-400 hover:text-rose-400 transition-colors hover:bg-rose-500/20 rounded-lg"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {client.email && (
                <div className="flex items-center text-sm text-slate-400 mb-3">
                  <Mail className="h-4 w-4 mr-2 flex-shrink-0" />
                  <span className="truncate font-medium">{client.email}</span>
                </div>
              )}

              {client.address && (
                <div className="flex items-start text-sm text-slate-400">
                  <MapPin className="h-4 w-4 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="break-words font-medium">{client.address}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <ClientModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false)
          setEditingClient(null)
        }}
        client={editingClient}
      />
    </div>
  )
}