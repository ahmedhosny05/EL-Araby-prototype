import React from 'react'
import EnergyChart from '../components/Charts/EnergyChart'
import AIInsightCard from '../components/AIInsightCard'
import AIAssistantPanel from '../components/AIAssistantPanel'
import { aiInsightCards, assistantMessages, assistantPrompts } from '../mock/data'

export default function Analytics(){
  return (
    <div className="container mx-auto space-y-8">
      <div>
        <div className="text-sm text-gray-400 uppercase tracking-[0.24em]">Analytics</div>
        <div className="text-2xl font-semibold">AI Recommendations & Reports</div>
        <div className="mt-2 max-w-3xl text-sm text-gray-300">The analytics layer now translates chart activity into appliance behavior, cost impact, and predictive warnings so the dashboard reads like a real advisor, not a static report.</div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 md:col-span-2">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="font-semibold text-white">Monthly Energy Report</div>
              <div className="text-sm text-gray-400">Usage and peak load across the last seven days</div>
            </div>
            <div className="rounded-full bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300 ring-1 ring-amber-400/20">Peak alert: Thursday</div>
          </div>
          <div className="mt-5 h-72">
            <EnergyChart />
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="font-semibold text-white">Executive Summary</div>
          <div className="mt-3 text-sm text-gray-300">A concentrated review of the strongest patterns found in the last billing cycle.</div>
          <div className="mt-4 space-y-4">
            {aiInsightCards.slice(0, 2).map((card) => (
              <div key={card.id} className="rounded-xl border border-white/10 bg-black/20 p-4">
                <div className="text-xs uppercase tracking-[0.2em] text-gray-400">{card.category}</div>
                <div className="mt-2 font-semibold text-white">{card.title}</div>
                <div className="mt-2 text-sm text-gray-300">{card.impact}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {aiInsightCards.slice(2, 5).map((card) => (
          <AIInsightCard key={card.id} {...card} />
        ))}
      </div>

      <AIAssistantPanel
        title="Ask for a deeper explanation of any chart movement"
        subtitle="The assistant can translate trend changes into appliance-level behavior, forecast the next peak window, and explain how savings were generated in plain language."
        messages={assistantMessages}
        prompts={assistantPrompts}
      />
    </div>
  )
}
