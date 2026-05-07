import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Zap } from 'lucide-react'

export default function Hero(){
  const navigate = useNavigate()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  }

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid md:grid-cols-2 gap-12 items-center py-16 relative"
    >
      <motion.div variants={itemVariants} className="relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.24em] text-gray-300 mb-6 backdrop-blur-md gap-2"
        >
          <Zap className="w-3 h-3 text-elred" />
          AI-powered appliance intelligence
        </motion.div>
        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent"
        >
          Smart Living Powered by <motion.span
            animate={{ backgroundPosition: '100% 0' }}
            transition={{ duration: 3, repeat: Infinity }}
            className="bg-gradient-to-r from-elred via-pink-500 to-purple-500 bg-clip-text text-transparent"
          >
            EL ARABY
          </motion.span>
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-6 text-lg text-gray-300 max-w-xl leading-relaxed"
        >
          Monitor energy, explain appliance behavior, forecast maintenance, and surface business-level recommendations in one connected ecosystem.
        </motion.p>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-8 flex gap-4 flex-wrap"
        >
          <motion.button
            whileHover={{ scale: 1.08, boxShadow: '0 25px 60px rgba(215, 38, 61, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/auth')}
            className="group flex items-center gap-2 bg-gradient-to-r from-elred to-pink-500 text-black px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300"
          >
            Explore Smart Home
            <motion.div
              animate={{ x: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="group-hover:translate-x-2 transition-transform"
            >
              <ArrowRight size={20} />
            </motion.div>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.15)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/auth')}
            className="border-2 border-gray-600 hover:border-white px-8 py-4 rounded-xl text-gray-200 font-semibold transition-all duration-300"
          >
            Business Solutions
          </motion.button>
        </motion.div>
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="relative group"
      >
        <motion.div
          animate={{
            boxShadow: [
              '0 0 60px rgba(215, 38, 61, 0.3)',
              '0 0 80px rgba(215, 38, 61, 0.5)',
              '0 0 60px rgba(215, 38, 61, 0.3)'
            ]
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute -inset-4 bg-gradient-to-r from-elred to-pink-500 rounded-3xl blur-2xl opacity-30"
        />
        <motion.div
          whileHover={{ y: -8 }}
          className="relative bg-glass p-8 rounded-3xl border border-white/10 backdrop-blur-md overflow-hidden"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-br from-elred/20 to-purple-600/20 rounded-full blur-3xl"
          />
          <div className="relative z-10">
            <div className="text-sm text-gray-400 uppercase tracking-[0.22em]">Live Home Snapshot</div>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-3xl font-semibold mt-4"
            >
              Total Usage
            </motion.div>
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-6xl text-elred font-black mt-3"
            >
              1.8 kWh
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="mt-4 pt-4 border-t border-white/10 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Estimated bill reduction</span>
                <span className="font-bold text-emerald-400">14% this month</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Peak window</span>
                <span className="font-bold text-amber-400">3 PM - 6 PM</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  )
}
