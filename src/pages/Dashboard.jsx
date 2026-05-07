import React from 'react'
import DashboardWidgets from '../components/DashboardWidgets'
import AIInsightCard from '../components/AIInsightCard'
import AIAssistantPanel from '../components/AIAssistantPanel'
import { aiInsightCards, assistantMessages, assistantPrompts } from '../mock/data'

export default function Dashboard(){
  return (
    <div className="container mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-gray-400 uppercase tracking-[0.24em]">Overview</div>
          <div className="text-2xl font-semibold">Smart Home Intelligence</div>
        </div>
        <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-300">Connected: Online</div>
      </div>

      <div>
        <DashboardWidgets />
      </div>

      <section>
        <AIAssistantPanel
          title="Your home advisor is watching for patterns"
          subtitle="I’m tracking appliance cycles, nightly deviations, and household load changes so recommendations stay specific to your home instead of generic energy tips."
          messages={assistantMessages}
          prompts={assistantPrompts}
        />
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {aiInsightCards.slice(3).map((card) => (
          <AIInsightCard key={card.id} {...card} />
        ))}
      </section>
    </div>
  )
}
