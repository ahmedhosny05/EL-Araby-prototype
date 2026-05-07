import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import FeatureCard from '../components/FeatureCard'
import AIInsightCard from '../components/AIInsightCard'
import AIAssistantPanel from '../components/AIAssistantPanel'
import { aiInsightCards, assistantMessages } from '../mock/data'
import { Cpu, Plug, Layers, Truck, Zap, TrendingUp, Shield, Sparkles } from 'lucide-react'

export default function Landing(){
  const navigate = useNavigate()
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  }
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  }
  return (
    <div className="container mx-auto space-y-10">
      <Hero />

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-4"
        >
          <motion.div variants={itemVariants}>
            <FeatureCard title="Energy Monitoring" desc="Real-time energy visibility and usage trends." icon={<Cpu/>} />
          </motion.div>
          <motion.div variants={itemVariants}>
            <FeatureCard title="Appliance Management" desc="Remote control and scheduling for devices." icon={<Plug/>} />
          </motion.div>
          <motion.div variants={itemVariants}>
            <FeatureCard title="Subscription Services" desc="Flexible appliance subscriptions for businesses." icon={<Layers/>} />
          </motion.div>
          <motion.div variants={itemVariants}>
            <FeatureCard title="Maintenance & Delivery" desc="Track service progress and deliveries live." icon={<Truck/>} />
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid lg:grid-cols-2 gap-6 items-start"
      >
        <div className="grid md:grid-cols-3 gap-4">
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -8, boxShadow: '0 30px 80px rgba(215, 38, 61, 0.2)' }}
            className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-8 backdrop-blur-md hover:border-white/20 transition-all duration-300"
          >
            <div className="inline-flex rounded-xl bg-blue-500/20 px-3 py-1 text-xs uppercase tracking-[0.2em] text-blue-300 mb-4">Philosophy</div>
            <div className="text-2xl font-semibold mt-3">From Appliances To Smart Services</div>
            <div className="mt-4 text-gray-300 leading-relaxed">EL ARABY transforms ownership into a connected experience — AI insights, subscriptions, and full lifecycle services.</div>
          </motion.div>
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -8, boxShadow: '0 30px 80px rgba(59, 130, 246, 0.2)' }}
            className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-8 backdrop-blur-md hover:border-white/20 transition-all duration-300"
          >
            <div className="inline-flex rounded-xl bg-purple-500/20 px-3 py-1 text-xs uppercase tracking-[0.2em] text-purple-300 mb-4">Platform</div>
            <div className="text-2xl font-semibold mt-3">One Platform, Many Devices</div>
            <div className="mt-4 text-gray-300 leading-relaxed">Integrate legacy appliances with smart plugs and access centralized controls for homes and businesses.</div>
          </motion.div>
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -8, boxShadow: '0 30px 80px rgba(168, 85, 247, 0.2)' }}
            className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-8 backdrop-blur-md hover:border-white/20 transition-all duration-300"
          >
            <div className="inline-flex rounded-xl bg-emerald-500/20 px-3 py-1 text-xs uppercase tracking-[0.2em] text-emerald-300 mb-4">Intelligence</div>
            <div className="text-2xl font-semibold mt-3">Insights & Recommendations</div>
            <div className="mt-4 text-gray-300 leading-relaxed">Personalized suggestions to reduce costs and improve appliance longevity.</div>
          </motion.div>
        </div>
        <motion.div variants={itemVariants}>
          <AIAssistantPanel
            title="A smart home and business advisor in one place"
            subtitle="The assistant combines appliance behavior, business package fit, and predictive warnings so users get recommendations that sound specific, practical, and credible."
            messages={assistantMessages}
            prompts={['Explain my energy spike', 'Recommend the best appliance upgrade', 'Summarize this week in business terms']}
          />
        </motion.div>
      </motion.section>

      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-3 gap-4"
      >
        {aiInsightCards.slice(0, 3).map((card) => (
          <motion.div key={card.id} variants={itemVariants}>
            <AIInsightCard {...card} />
          </motion.div>
        ))}
      </motion.section>

      <motion.section
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-4"
        >
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -6, boxShadow: '0 25px 70px rgba(16, 185, 129, 0.15)' }}
            className="group relative rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-500/10 to-white/5 p-8 backdrop-blur-md hover:border-emerald-400/30 transition-all duration-300 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 to-emerald-500/0 group-hover:from-emerald-500/5 group-hover:to-emerald-500/2 transition duration-500"></div>
            <div className="relative">
              <motion.div whileHover={{ scale: 1.1 }} className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-4">
                <TrendingUp className="text-emerald-400" size={24} />
              </motion.div>
              <div className="text-sm text-emerald-300 font-semibold uppercase tracking-[0.24em]">Savings</div>
              <div className="text-4xl font-bold mt-2">15%</div>
              <div className="text-gray-300 mt-3">Average energy reduction for optimized households.</div>
            </div>
          </motion.div>
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -6, boxShadow: '0 25px 70px rgba(59, 130, 246, 0.15)' }}
            className="group relative rounded-3xl border border-white/10 bg-gradient-to-br from-blue-500/10 to-white/5 p-8 backdrop-blur-md hover:border-blue-400/30 transition-all duration-300 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:to-blue-500/2 transition duration-500"></div>
            <div className="relative">
              <motion.div whileHover={{ scale: 1.1 }} className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-4">
                <Zap className="text-blue-400" size={24} />
              </motion.div>
              <div className="text-sm text-blue-300 font-semibold uppercase tracking-[0.24em]">Coverage</div>
              <div className="text-4xl font-bold mt-2">100k+</div>
              <div className="text-gray-300 mt-3">Connected devices across homes and businesses.</div>
            </div>
          </motion.div>
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -6, boxShadow: '0 25px 70px rgba(168, 85, 247, 0.15)' }}
            className="group relative rounded-3xl border border-white/10 bg-gradient-to-br from-purple-500/10 to-white/5 p-8 backdrop-blur-md hover:border-purple-400/30 transition-all duration-300 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-purple-500/0 group-hover:from-purple-500/5 group-hover:to-purple-500/2 transition duration-500"></div>
            <div className="relative">
              <motion.div whileHover={{ scale: 1.1 }} className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-4">
                <Shield className="text-purple-400" size={24} />
              </motion.div>
              <div className="text-sm text-purple-300 font-semibold uppercase tracking-[0.24em]">Support</div>
              <div className="text-4xl font-bold mt-2">24/7</div>
              <div className="text-gray-300 mt-3">Dedicated monitoring and AI-driven alerts.</div>
            </div>
          </motion.div>
        </motion.div>
      </motion.section>

      <motion.section
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <motion.div
          whileHover={{ y: -4, boxShadow: '0 30px 80px rgba(215, 38, 61, 0.15)' }}
          className="rounded-3xl border border-white/10 bg-gradient-to-r from-white/10 to-white/5 p-10 backdrop-blur-md hover:border-white/20 transition-all duration-300 text-center"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Sparkles className="w-10 h-10 text-elred mx-auto mb-4" />
            <div className="text-2xl font-semibold mb-2">Trusted by businesses and homeowners</div>
            <div className="text-gray-400 text-lg max-w-2xl mx-auto">"EL ARABY Platform reduced our energy bill and simplified appliance management." — Retail café</div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.08, boxShadow: '0 20px 50px rgba(215, 38, 61, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/auth')}
            className="bg-gradient-to-r from-elred to-pink-500 text-black px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:shadow-lg"
          >
            Get Started Now
          </motion.button>
        </motion.div>
      </motion.section>
    </div>
  )
}
