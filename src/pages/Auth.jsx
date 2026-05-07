import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, Building2, Coffee, Hotel, ShoppingCart, Utensils, Zap, BarChart3, ChevronRight } from 'lucide-react'

export default function Auth() {
  const navigate = useNavigate()
  const [selectedRole, setSelectedRole] = useState(null)

  const userTypes = [
    {
      id: 'home',
      title: 'Home Owner',
      icon: Home,
      color: 'from-blue-500 to-cyan-500',
      desc: 'Monitor your home appliances and get personalized energy insights.',
      action: 'Explore Home Dashboard'
    }
  ]

  const businessTypes = [
    {
      id: 'hotel',
      title: 'Hotel',
      icon: Hotel,
      color: 'from-purple-500 to-pink-500',
      desc: 'Manage appliances across multiple rooms and guest facilities.',
      action: 'View Hotel Packages'
    },
    {
      id: 'restaurant',
      title: 'Restaurant / Café',
      icon: Coffee,
      color: 'from-orange-500 to-red-500',
      desc: 'Optimize kitchen appliances and track operational efficiency.',
      action: 'View Restaurant Packages'
    },
    {
      id: 'retail',
      title: 'Retail Store',
      icon: ShoppingCart,
      color: 'from-green-500 to-emerald-500',
      desc: 'Manage refrigeration, lighting, and point-of-sale systems.',
      action: 'View Retail Packages'
    },
    {
      id: 'catering',
      title: 'Catering / Food Service',
      icon: Utensils,
      color: 'from-yellow-500 to-orange-500',
      desc: 'Control commercial kitchens and food storage appliances.',
      action: 'View Catering Packages'
    }
  ]

  const handleSelection = (type) => {
    localStorage.setItem('userType', type)
    setSelectedRole(type)
    setTimeout(() => {
      if (type === 'home') {
        navigate('/dashboard')
      } else {
        navigate('/business', { state: { serviceType: type } })
      }
    }, 600)
  }

  const handleExplore = () => {
    navigate('/landing')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white overflow-hidden">
      {/* Animated background elements */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-elred/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl"></div>
      </motion.div>

      <div className="relative z-10">
        {/* Header */}
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="border-b border-white/10 backdrop-blur-md"
        >
          <div className="container mx-auto flex items-center justify-between py-6 px-6">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => navigate('/')}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-elred to-pink-500 flex items-center justify-center text-white font-bold text-lg">
                EA
              </div>
              <div>
                <div className="font-semibold text-lg">EL ARABY</div>
                <div className="text-xs text-gray-400">Smart Living Platform</div>
              </div>
            </motion.div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleExplore}
              className="text-sm text-gray-300 hover:text-white transition"
            >
              Learn more
            </motion.button>
          </div>
        </motion.header>

        {/* Main Content */}
        <div className="container mx-auto px-6 py-16">
          {/* Title Section */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-center mb-16"
          >
            <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.24em] text-gray-300 mb-6">
              Choose your role
            </div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-4">
              Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-elred via-pink-500 to-purple-500">Smart Living</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Select your profile to get started with personalized appliance monitoring, AI insights, and subscription services.
            </p>
          </motion.div>

          {/* Home User Section */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mb-20"
          >
            <div className="flex items-center gap-4 mb-8">
              <Home size={24} className="text-blue-400" />
              <h2 className="text-2xl font-bold">For Home Owners</h2>
            </div>
            <div className="grid md:grid-cols-1 gap-4">
              {userTypes.map((type, idx) => (
                <motion.div
                  key={type.id}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.3 + idx * 0.1 }}
                  whileHover={{ scale: 1.02, y: -4 }}
                  onClick={() => handleSelection(type.id)}
                  className="group relative cursor-pointer"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition duration-500"></div>
                  <div className="relative rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-md hover:border-white/20 transition-all duration-300">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-6">
                        <motion.div
                          whileHover={{ rotate: 10, scale: 1.1 }}
                          className={`w-16 h-16 rounded-xl bg-gradient-to-br ${type.color} flex items-center justify-center text-white flex-shrink-0`}
                        >
                          <type.icon size={28} />
                        </motion.div>
                        <div>
                          <h3 className="text-2xl font-bold text-white mb-2">{type.title}</h3>
                          <p className="text-gray-400 mb-4">{type.desc}</p>
                          <motion.div
                            whileHover={{ x: 4 }}
                            className="flex items-center gap-2 text-blue-400 font-semibold"
                          >
                            {type.action}
                            <ChevronRight size={18} />
                          </motion.div>
                        </div>
                      </div>
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="rounded-xl bg-blue-500/20 px-6 py-3 border border-blue-400/30 text-sm font-semibold text-blue-300"
                      >
                        Get Started
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-16"
          ></motion.div>

          {/* Business Section */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <BarChart3 size={24} className="text-purple-400" />
              <h2 className="text-2xl font-bold">For Businesses</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {businessTypes.map((type, idx) => (
                <motion.div
                  key={type.id}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.6 + idx * 0.08 }}
                  whileHover={{ scale: 1.05, y: -8 }}
                  onClick={() => handleSelection(type.id)}
                  className="group relative cursor-pointer h-full"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${type.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-40 transition duration-500`}></div>
                  <div className="relative rounded-2xl border border-white/10 bg-white/5 p-6 h-full backdrop-blur-md hover:border-white/20 transition-all duration-300 flex flex-col">
                    <motion.div
                      whileHover={{ rotate: 12, scale: 1.15 }}
                      className={`w-14 h-14 rounded-xl bg-gradient-to-br ${type.color} flex items-center justify-center text-white mb-4`}
                    >
                      <type.icon size={24} />
                    </motion.div>
                    <h3 className="text-lg font-bold text-white mb-2">{type.title}</h3>
                    <p className="text-sm text-gray-400 mb-4 flex-grow">{type.desc}</p>
                    <motion.div
                      whileHover={{ x: 2 }}
                      className="flex items-center gap-2 text-sm font-semibold text-gray-300 group-hover:text-white transition"
                    >
                      {type.action}
                      <ChevronRight size={16} />
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Footer Info */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="mt-20 pt-12 border-t border-white/10 text-center"
          >
            <p className="text-gray-400 mb-4">New to EL ARABY? We'll guide you through setup and connect your appliances in minutes.</p>
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
              <Zap size={14} className="text-elred" />
              <span>All packages include 24/7 AI-powered monitoring and predictive maintenance alerts.</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
