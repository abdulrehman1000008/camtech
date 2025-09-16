import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { QueryProvider } from '@/components/providers/QueryProvider'
import { Toaster } from '@/components/ui/sonner'
import AppLayout from './components/AppLayout'
import Dashboard from './components/screens/Dashboard'
import Masters from './components/screens/Masters'
import Outputs from './components/screens/Outputs'
import BillingDetails from './components/screens/BillingDetails'
import Inputs from './components/screens/Inputs'
// import Settings from './components/screens/Settings'
import NotFound from './components/screens/NotFound'

function App() {
  return (
    <QueryProvider>
      <Router>
        <Routes>
          {/* Main application routes with layout */}
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="masters" element={<Masters />} />
            <Route path="inputs" element={<Inputs />} />
            <Route path="outputs" element={<Outputs />} />
            <Route path="billing-details" element={<BillingDetails />} />
            {/* <Route path="settings" element={<Settings />} /> */}
          </Route>
          
          {/* 404 route without layout */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Toaster />
      </Router>
    </QueryProvider>
  )
}

export default App