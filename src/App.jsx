import React from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import Auth from './pages/Auth'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import Business from './pages/Business'
import Maintenance from './pages/Maintenance'
import Analytics from './pages/Analytics'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

export default function App(){
  const loc = useLocation()
  const isAuthPage = loc.pathname === '/auth'

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white">
      {!isAuthPage && <Navbar />}
      <main className="p-6">
        <Routes>
          <Route path="/auth" element={<Auth/>} />
          <Route path="/" element={<Landing/>} />
          <Route path="/landing" element={<Landing/>} />
          <Route path="/dashboard" element={<Dashboard/>} />
          <Route path="/business" element={<Business/>} />
          <Route path="/maintenance" element={<Maintenance/>} />
          <Route path="/analytics" element={<Analytics/>} />
        </Routes>
      </main>
      {!isAuthPage && <Footer />}
    </div>
  )
}
