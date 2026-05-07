import React from 'react'
import AIInsightCard from '../components/AIInsightCard'
import AIAssistantPanel from '../components/AIAssistantPanel'
import { maintenanceSignals, assistantMessages } from '../mock/data'

export default function Maintenance(){
  return (
    <div className="container mx-auto space-y-8">
      <div>
        <div className="text-sm text-gray-400 uppercase tracking-[0.24em]">Maintenance & Tracking</div>
        <div className="text-2xl font-semibold">Service Requests & Delivery</div>
        <div className="mt-2 max-w-3xl text-sm text-gray-300">Maintenance now includes predictive warnings, risk scoring, and realistic service timing so users can see why a request matters before equipment fails.</div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="font-semibold text-white">Open Requests</div>
          <div className="mt-3 text-gray-300">You have 2 pending service requests</div>
          <div className="mt-4 space-y-3">
            <div className="p-3 bg-black/20 rounded-xl flex items-center justify-between border border-white/10">
              <div>
                <div className="font-semibold">Refrigerator — Warranty Repair</div>
                <div className="text-sm text-gray-400">Scheduled: Tomorrow, 10:00</div>
              </div>
              <div className="text-sm text-emerald-300">Technician en route</div>
            </div>

            <div className="p-3 bg-black/20 rounded-xl flex items-center justify-between border border-white/10">
              <div>
                <div className="font-semibold">Washing Machine — Maintenance</div>
                <div className="text-sm text-gray-400">Scheduled: In 3 days</div>
              </div>
              <div className="text-sm text-amber-300">Awaiting assignment</div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="font-semibold text-white">Deliveries</div>
          <div className="mt-3 text-gray-300">Track appliance delivery status and ETA.</div>
          <div className="mt-4">
            <div className="p-3 bg-black/20 rounded-xl border border-white/10">Order #3421 — Out for delivery — ETA 2 hours</div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {maintenanceSignals.map((signal) => (
          <div key={signal.id} className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-sm uppercase tracking-[0.2em] text-gray-400">Predictive maintenance</div>
                <div className="mt-1 text-lg font-semibold text-white">{signal.title}</div>
              </div>
              <div className={`rounded-full px-3 py-1 text-xs font-semibold ${signal.severity === 'high' ? 'bg-rose-400/15 text-rose-300' : 'bg-amber-400/15 text-amber-300'}`}>
                ETA {signal.eta}
              </div>
            </div>
            <p className="mt-3 text-sm leading-6 text-gray-300">{signal.detail}</p>
            <div className="mt-4 flex items-center justify-between text-sm text-gray-400">
              <span>Confidence {signal.confidence}%</span>
              <span>{signal.severity === 'high' ? 'Service priority elevated' : 'Monitor for drift'}</span>
            </div>
          </div>
        ))}
      </div>

      <AIAssistantPanel
        title="Maintenance advisor for early failure detection"
        subtitle="I’m watching duty cycles, vibration patterns, and repair recurrence so service teams can intervene before downtime affects the user experience."
        messages={assistantMessages}
        prompts={['When should I service the refrigerator?', 'Which appliance is most urgent?', 'Show the next maintenance window']}
      />
    </div>
  )
}
