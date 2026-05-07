import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, LogOut } from 'lucide-react'

export default function Navbar(){
  const loc = useLocation()
  const userType = localStorage.getItem('userType')

  const handleLogout = () => {
    localStorage.removeItem('userType')
    window.location.href = '/auth'
  }

  return (
    <header className="border-b border-gray-800 backdrop-blur-md bg-black/50">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => window.location.href = '/'}
        >
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-elred to-pink-500 flex items-center justify-center text-black font-bold">EA</div>
          <div>
            <div className="font-semibold">EL ARABY</div>
            <div className="text-xs text-gray-400">Smart Living Platform</div>
          </div>
        </motion.div>
        <nav className="hidden md:flex gap-6 items-center text-sm text-gray-200">
          {userType && (
            <>
              <Link to="/dashboard" className={loc.pathname==='/dashboard'? 'text-white font-semibold':'text-gray-300 hover:text-white transition'}>Dashboard</Link>
              <Link to="/business" className={loc.pathname==='/business'? 'text-white font-semibold':'text-gray-300 hover:text-white transition'}>Business</Link>
              <Link to="/maintenance" className={loc.pathname==='/maintenance'? 'text-white font-semibold':'text-gray-300 hover:text-white transition'}>Maintenance</Link>
              <Link to="/analytics" className={loc.pathname==='/analytics'? 'text-white font-semibold':'text-gray-300 hover:text-white transition'}>Analytics</Link>
            </>
          )}
        </nav>
        <div className="flex items-center gap-3">
          {userType && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              className="flex items-center gap-2 text-gray-300 hover:text-white transition text-sm"
            >
              <LogOut size={16} />
              Logout
            </motion.button>
          )}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden md:inline-block bg-elred hover:brightness-90 text-black px-4 py-2 rounded font-semibold transition"
          >
            Get Started
          </motion.button>
          <button className="p-2 md:hidden bg-gray-800 rounded hover:bg-gray-700 transition"><Menu size={18} /></button>
        </div>
      </div>
    </header>
  )
}
