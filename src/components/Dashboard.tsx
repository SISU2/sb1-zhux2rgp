import React from 'react'
import { useAppStore } from '../store/app'
import DashboardOverview from './Dashboard/DashboardOverview'
import ClientList from './Clients/ClientList'
import InvoiceList from './Invoices/InvoiceList'
import InvoiceTemplatePage from './Templates/InvoiceTemplatePage'

export default function Dashboard() {
  const { activeTab } = useAppStore()

  if (activeTab === 'dashboard') {
    return <DashboardOverview />
  }

  if (activeTab === 'template') {
    return <InvoiceTemplatePage />
  }

  return (
    <div className="min-h-screen bg-slate-900 px-6 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-white">
            {activeTab === 'clients' ? 'Kunden verwalten' : 
             activeTab === 'invoices' ? 'Rechnungen verwalten' : 
             'Rechnungsvorlage anpassen'}
          </h2>
          <p className="mt-2 text-slate-400 text-sm">
            {activeTab === 'clients' 
              ? 'Verwalten Sie Ihre Kundendaten für eine einfache Rechnungsstellung'
              : activeTab === 'invoices'
              ? 'Erstellen und verwalten Sie Ihre Rechnungen'
              : 'Passen Sie das Design Ihrer Rechnungen an'
            }
          </p>
        </div>

        {activeTab === 'clients' ? <ClientList /> : <InvoiceList />}
      </div>
    </div>
  )
}