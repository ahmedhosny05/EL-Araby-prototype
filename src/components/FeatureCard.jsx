import React from 'react'
import { motion } from 'framer-motion'

export default function FeatureCard({title, desc, icon}){
  return (
    <motion.div
      whileHover={{y:-8, boxShadow: '0 25px 70px rgba(215, 38, 61, 0.15)'}}
      className="group relative bg-glass p-6 rounded-2xl border border-white/10 shadow-xl hover:border-white/20 transition-all duration-300 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 opacity-0 group-hover:opacity-100 transition duration-500" />
      <div className="relative flex items-start gap-4">
        <motion.div
          whileHover={{ rotate: 12, scale: 1.15 }}
          className="w-16 h-16 rounded-xl bg-gradient-to-br from-elred/20 to-pink-500/20 flex items-center justify-center text-white border border-white/10 flex-shrink-0 group-hover:border-white/20 transition duration-300"
        >
          {icon}
        </motion.div>
        <div className="flex-grow">
          <motion.div
            initial={{ opacity: 0.8 }}
            whileHover={{ opacity: 1 }}
            className="font-semibold text-lg text-white"
          >
            {title}
          </motion.div>
          <motion.div
            initial={{ opacity: 0.6 }}
            whileHover={{ opacity: 0.9 }}
            className="text-sm text-gray-400 mt-2 leading-relaxed"
          >
            {desc}
          </motion.div>
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        className="mt-4 pt-4 border-t border-white/10 text-xs text-gray-500 group-hover:text-gray-400 transition"
      >
        Explore feature →
      </motion.div>
    </motion.div>
  )
}
