import React, { useEffect, useState } from 'react'
import { useAppStore } from '../../store/app'
import { Euro, CheckCircle, AlertTriangle, FileText, Users, TrendingUp, Calendar } from 'lucide-react'
import { format } from 'date-fns'
import { de } from 'date-fns/locale'

export default function DashboardOverview() {
  const { invoices, clients, loadInvoices, loadClients } = useAppStore()
  const [stats, setStats] = useState({
    totalRevenue: 0,
    paidInvoices: 0,
    overdueInvoices: 0,
    totalInvoices: 0,
    totalClients: 0,
    recentInvoices: [] as any[]
  })

  useEffect(() => {
    loadInvoices()
    loadClients()
  }, [loadInvoices, loadClients])

  useEffect(() => {
    if (invoices.length > 0) {
      const totalRevenue = invoices
        .filter(inv => inv.status === 'paid')
        .reduce((sum, inv) => sum + inv.total, 0)

      const paidInvoices = invoices.filter(inv => inv.status === 'paid').length
      const overdueInvoices = invoices.filter(inv => inv.status === 'overdue').length
      const recentInvoices = invoices.slice(0, 5)

      setStats({
        totalRevenue,
        paidInvoices,
        overdueInvoices,
        totalInvoices: invoices.length,
        totalClients: clients.length,
        recentInvoices
      })
    }
  }, [invoices, clients])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'text-emerald-400'
      case 'sent': return 'text-blue-400'
      case 'overdue': return 'text-rose-400'
      default: return 'text-slate-400'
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

  return (
    <div className="min-h-screen bg-slate-900 px-6 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-white mb-2">Dashboard Overview</h1>
          <p className="text-slate-400 text-sm">Überblick über Ihre Rechnungen und Kunden</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {/* Total Revenue */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6 hover:bg-slate-800/70 transition-all duration-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium mb-2">
                  Gesamtumsatz
                </p>
                <p className="text-2xl font-semibold text-white">
                  {formatCurrency(stats.totalRevenue)}
                </p>
              </div>
              <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                <Euro className="h-5 w-5 text-emerald-400" />
              </div>
            </div>
          </div>

          {/* Paid Invoices */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6 hover:bg-slate-800/70 transition-all duration-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium mb-2">
                  Bezahlte Rechnungen
                </p>
                <p className="text-2xl font-semibold text-white">
                  {stats.paidInvoices}
                </p>
              </div>
              <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-blue-400" />
              </div>
            </div>
          </div>

          {/* Overdue Invoices */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6 hover:bg-slate-800/70 transition-all duration-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium mb-2">
                  Überfällige Rechnungen
                </p>
                <p className="text-2xl font-semibold text-white">
                  {stats.overdueInvoices}
                </p>
              </div>
              <div className="w-10 h-10 bg-rose-500/20 rounded-lg flex items-center justify-center">
                <AlertTriangle className="h-5 w-5 text-rose-400" />
              </div>
            </div>
          </div>

          {/* Total Clients */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6 hover:bg-slate-800/70 transition-all duration-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium mb-2">
                  Kunden
                </p>
                <p className="text-2xl font-semibold text-white">
                  {stats.totalClients}
                </p>
              </div>
              <div className="w-10 h-10 bg-violet-500/20 rounded-lg flex items-center justify-center">
                <Users className="h-5 w-5 text-violet-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Invoices */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white flex items-center">
                <FileText className="h-5 w-5 mr-3 text-slate-400" />
                Neueste Rechnungen
              </h3>
              <button 
                onClick={() => {
                  const { useAppStore } = require('../../store/app')
                  useAppStore.getState().setActiveTab('invoices')
                }}
                className="text-slate-400 hover:text-white text-sm font-medium transition-colors"
              >
                Alle anzeigen →
              </button>
            </div>

            <div className="space-y-3">
              {stats.recentInvoices.length > 0 ? (
                stats.recentInvoices.map((invoice) => (
                  <div key={invoice.id} className="flex items-center justify-between py-3 border-b border-slate-700/50 last:border-b-0">
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-white font-medium text-sm">#{invoice.invoice_number}</p>
                        <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                          invoice.status === 'paid' ? 'bg-emerald-500/20 text-emerald-400' :
                          invoice.status === 'sent' ? 'bg-blue-500/20 text-blue-400' :
                          invoice.status === 'overdue' ? 'bg-rose-500/20 text-rose-400' :
                          'bg-slate-500/20 text-slate-400'
                        }`}>
                          {getStatusText(invoice.status)}
                        </span>
                      </div>
                      <p className="text-slate-400 text-sm mt-1">{invoice.client?.name}</p>
                      <p className="text-slate-500 text-xs">
                        {format(new Date(invoice.date), 'dd.MM.yyyy', { locale: de })}
                      </p>
                    </div>
                    <div className="text-right ml-4">
                      <p className="text-white font-semibold text-sm">{formatCurrency(invoice.total)}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 mx-auto bg-slate-700/50 rounded-full flex items-center justify-center mb-4">
                    <FileText className="h-8 w-8 text-slate-400" />
                  </div>
                  <h3 className="text-lg font-medium text-white mb-2">Noch keine Rechnungen</h3>
                  <p className="text-slate-400 text-sm">Erstellen Sie Ihre erste Rechnung</p>
                </div>
              )}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white flex items-center">
                <TrendingUp className="h-5 w-5 mr-3 text-slate-400" />
                Schnellübersicht
              </h3>
            </div>

            <div className="space-y-4">
              {/* Monthly Revenue */}
              <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-blue-500/20 rounded-lg mr-3 flex items-center justify-center">
                    <Calendar className="h-4 w-4 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">Diesen Monat</p>
                    <p className="text-slate-400 text-xs">Umsatz</p>
                  </div>
                </div>
                <p className="text-white font-semibold text-sm">
                  {formatCurrency(
                    invoices
                      .filter(inv => 
                        inv.status === 'paid' && 
                        new Date(inv.date).getMonth() === new Date().getMonth()
                      )
                      .reduce((sum, inv) => sum + inv.total, 0)
                  )}
                </p>
              </div>

              {/* Pending Invoices */}
              <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-amber-500/20 rounded-lg mr-3 flex items-center justify-center">
                    <FileText className="h-4 w-4 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">Ausstehend</p>
                    <p className="text-slate-400 text-xs">Rechnungen</p>
                  </div>
                </div>
                <p className="text-white font-semibold text-sm">
                  {invoices.filter(inv => inv.status === 'sent').length}
                </p>
              </div>

              {/* Draft Invoices */}
              <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-slate-500/20 rounded-lg mr-3 flex items-center justify-center">
                    <FileText className="h-4 w-4 text-slate-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">Entwürfe</p>
                    <p className="text-slate-400 text-xs">Rechnungen</p>
                  </div>
                </div>
                <p className="text-white font-semibold text-sm">
                  {invoices.filter(inv => inv.status === 'draft').length}
                </p>
              </div>

              {/* Average Invoice Value */}
              <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-emerald-500/20 rounded-lg mr-3 flex items-center justify-center">
                    <TrendingUp className="h-4 w-4 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">Durchschnitt</p>
                    <p className="text-slate-400 text-xs">Pro Rechnung</p>
                  </div>
                </div>
                <p className="text-white font-semibold text-sm">
                  {formatCurrency(
                    invoices.length > 0 
                      ? invoices.reduce((sum, inv) => sum + inv.total, 0) / invoices.length
                      : 0
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}