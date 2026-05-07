import React from 'react'
import { appliances, aiInsightCards } from '../mock/data'
import EnergyChart from './Charts/EnergyChart'
import { Zap, Thermometer, Clock, TrendingUp, ShieldAlert, DollarSign } from 'lucide-react'
import AIInsightCard from './AIInsightCard'

export default function DashboardWidgets(){
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-glass p-5 rounded-2xl border border-white/10 shadow-[0_18px_50px_rgba(0,0,0,0.24)]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-gray-400">Energy intelligence</div>
              <div className="text-2xl font-semibold mt-1">This week compared with last week</div>
            </div>
            <div className="text-right">
              <div className="text-elred font-bold text-3xl">1.8 kWh</div>
              <div className="text-sm text-gray-400">-15% vs last week</div>
            </div>
          </div>
          <div className="mt-4 h-56">
            <EnergyChart />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            <div className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
              <div className="text-xs text-gray-400">Night load</div>
              <div className="mt-1 flex items-center gap-2 font-semibold text-white"><TrendingUp size={14} className="text-emerald-400" /> +17%</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
              <div className="text-xs text-gray-400">Peak window</div>
              <div className="mt-1 font-semibold text-white">3 PM - 6 PM</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
              <div className="text-xs text-gray-400">Cost saved</div>
              <div className="mt-1 flex items-center gap-2 font-semibold text-white"><DollarSign size={14} className="text-amber-400" /> 320 EGP</div>
            </div>
            <div className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
              <div className="text-xs text-gray-400">Confidence</div>
              <div className="mt-1 flex items-center gap-2 font-semibold text-white"><ShieldAlert size={14} className="text-sky-400" /> 92%</div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-emerald-400/15 to-white/5 p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-black/20 p-3"><Zap /></div>
              <div>
                <div className="text-sm text-gray-400">AI Alert</div>
                <div className="font-semibold text-white">AC load is unusually high during afternoon peak</div>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 flex items-center gap-3">
            <div className="p-3 bg-black/20 rounded-xl"><Thermometer /></div>
            <div>
              <div className="text-sm text-gray-400">Device health</div>
              <div className="font-semibold text-white">Refrigerator: watch closely</div>
              <div className="text-xs text-gray-400">Seal efficiency and compressor duty cycle are trending upward.</div>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 flex items-center gap-3">
            <div className="p-3 bg-black/20 rounded-xl"><Clock /></div>
            <div>
              <div className="text-sm text-gray-400">Weekly savings</div>
              <div className="font-semibold text-white">You saved 15% this week</div>
              <div className="text-xs text-gray-400">Most gains came from off-peak scheduling and overnight optimization.</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {appliances.map((a) => (
          <div key={a.id} className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-[0_12px_30px_rgba(0,0,0,0.18)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-semibold text-white">{a.name}</div>
                <div className="text-sm text-gray-400">{a.room} · Age {a.ageYears} years</div>
              </div>
              <div className="text-right">
                <div className="font-bold text-elred">{a.power}W</div>
                <div className="text-sm text-gray-400">Eff {a.efficiency}%</div>
              </div>
            </div>
            <div className="mt-3 rounded-xl bg-black/20 p-3 text-sm text-gray-200 ring-1 ring-white/10">
              {a.insight}
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-gray-400">
              <span>Status: <span className="text-emerald-400">{a.status}</span></span>
              <span>{a.weeklyDelta}% above baseline</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {aiInsightCards.slice(0, 3).map((card) => (
          <AIInsightCard key={card.id} {...card} />
        ))}
      </div>
    </div>
  )
}
