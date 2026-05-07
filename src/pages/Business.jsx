import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { businessPlans, businessInsightCards, assistantMessages } from '../mock/data'
import AIInsightCard from '../components/AIInsightCard'
import AIAssistantPanel from '../components/AIAssistantPanel'
import { Hotel, Coffee, ShoppingCart, Utensils, ChevronLeft } from 'lucide-react'

const serviceTypeInfo = {
  hotel: {
    title: 'Hotel Management Package',
    icon: Hotel,
    color: 'from-purple-500 to-pink-500',
    desc: 'Optimize guest comfort while managing energy across multiple rooms and common areas.',
    focus: 'Multi-room climate control, guest appliances, minibar management'
  },
  restaurant: {
    title: 'Restaurant & Café Package',
    icon: Coffee,
    color: 'from-orange-500 to-red-500',
    desc: 'Control kitchen appliances, optimize food storage, and track operational efficiency.',
    focus: 'Kitchen equipment, refrigeration systems, operational monitoring'
  },
  retail: {
    title: 'Retail Store Package',
    icon: ShoppingCart,
    color: 'from-green-500 to-emerald-500',
    desc: 'Manage refrigeration, lighting, and point-of-sale systems across locations.',
    focus: 'Refrigerated displays, lighting systems, POS equipment'
  },
  catering: {
    title: 'Catering & Food Service Package',
    icon: Utensils,
    color: 'from-yellow-500 to-orange-500',
    desc: 'Control commercial kitchen appliances and food storage for events and operations.',
    focus: 'Commercial ovens, storage systems, mobile equipment'
  }
}

export default function Business(){
  const location = useLocation()
  const navigate = useNavigate()
  const serviceType = location.state?.serviceType || localStorage.getItem('userType') || 'hotel'
  const service = serviceTypeInfo[serviceType]
  const ServiceIcon = service.icon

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
      transition: { duration: 0.6 }
    }
  }

  return (
    <div className="container mx-auto space-y-8">
      <motion.button
        whileHover={{ x: -4 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate('/auth')}
        className="flex items-center gap-2 text-gray-400 hover:text-white transition mb-4"
      >
        <ChevronLeft size={18} />
        Back to role selection
      </motion.button>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`rounded-3xl border border-white/10 bg-gradient-to-br ${service.color} bg-opacity-5 p-10 backdrop-blur-md`}
      >
        <div className="flex items-start justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white`}
              >
                <ServiceIcon size={32} />
              </motion.div>
              <div>
                <div className="text-sm text-gray-400 uppercase tracking-[0.24em]">Business Solutions</div>
                <div className="text-3xl font-bold">{service.title}</div>
              </div>
            </div>
            <p className="text-gray-300 mt-2 max-w-2xl">{service.desc}</p>
            <div className="mt-4 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2">
              <span className="text-sm text-gray-400\">Focus: {service.focus}</span>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <div className="text-sm text-gray-400 uppercase tracking-[0.24em]">Service Packages</div>
        <div className="text-2xl font-semibold mt-1">Recommended Plans for Your Business</div>
        <div className="mt-2 max-w-3xl text-sm text-gray-300">Choose a package that matches your appliance inventory and growth plans. All plans include AI monitoring, predictive maintenance, and 24/7 support.</div>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid md:grid-cols-3 gap-6"
      >
        {businessPlans.map((plan, idx) => (
          <motion.div
            key={plan.id}
            variants={itemVariants}
            whileHover={{ y: -8, boxShadow: '0 30px 80px rgba(215, 38, 61, 0.2)' }}
            className={`rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_18px_45px_rgba(0,0,0,0.2)] hover:border-white/20 transition-all duration-300 ${
              idx === 1 ? 'ring-2 ring-elred md:scale-105' : ''
            }`}
          >
            {idx === 1 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex rounded-full bg-gradient-to-r from-elred to-pink-500 text-white text-xs font-bold uppercase tracking-[0.2em] px-3 py-1 mb-4"
              >
                Most Popular
              </motion.div>
            )}
            <div className="flex items-center justify-between">
              <div className="text-lg font-semibold text-white">{plan.title}</div>
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-300"
              >
                {plan.utilization}% fit
              </motion.div>
            </div>
            <div className="text-4xl font-bold text-elred mt-3 mb-2">${plan.price}<span className="text-lg text-gray-400">/mo</span></div>
            <p className="mt-3 text-sm text-gray-300">{plan.insight}</p>
            <ul className="mt-5 text-gray-300 space-y-3">
              {plan.features.map((feature, index) => (
                <motion.li
                  key={index}
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  className="flex items-center gap-2"
                >
                  <motion.span className="w-1.5 h-1.5 rounded-full bg-elred"></motion.span>
                  {feature}
                </motion.li>
              ))}
            </ul>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 15px 40px rgba(215, 38, 61, 0.3)' }}
              whileTap={{ scale: 0.95 }}
              className="mt-6 w-full bg-elred text-black px-4 py-3 rounded-xl font-semibold hover:brightness-110 transition"
            >
              Select Plan
            </motion.button>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="text-sm text-gray-400 uppercase tracking-[0.24em]">AI Insights</div>
        <div className="text-2xl font-semibold mt-1">Recommendations for Your Business</div>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        <div className="space-y-4">
          {businessInsightCards.map((card) => (
            <motion.div key={card.id} variants={itemVariants}>
              <AIInsightCard {...card} />
            </motion.div>
          ))}
        </div>
        <motion.div variants={itemVariants}>
          <AIAssistantPanel
            title="Business advisor for capacity, cost, and growth"
            subtitle="The assistant identifies plan fit, appliance saturation, and business growth trends so your team can react before demand creates downtime or overspend."
            messages={assistantMessages}
            prompts={['Compare plan ROI', 'Forecast next month usage', 'Find the next upgrade trigger']}
          />
        </motion.div>
      </motion.div>
    </div>
  )
}
