import React from 'react'
import { Activity, BadgeAlert, CheckCircle2, Info, ShieldAlert, Sparkles, Target } from 'lucide-react'

const statusConfig = {
  success: {
    icon: CheckCircle2,
    accent: 'from-emerald-500/25 to-emerald-500/5 border-emerald-400/40',
    label: 'Positive'
  },
  warning: {
    icon: ShieldAlert,
    accent: 'from-amber-500/25 to-amber-500/5 border-amber-400/40',
    label: 'Watch'
  },
  danger: {
    icon: BadgeAlert,
    accent: 'from-rose-500/25 to-rose-500/5 border-rose-400/40',
    label: 'Critical'
  },
  info: {
    icon: Info,
    accent: 'from-sky-500/25 to-sky-500/5 border-sky-400/40',
    label: 'Insight'
  }
}

const iconMap = {
  Activity,
  Sparkles,
  Target,
  Info,
  BadgeAlert,
  CheckCircle2,
  ShieldAlert
}

export default function AIInsightCard({ category, title, detail, impact, confidence, trend, status = 'info', icon = 'Sparkles' }) {
  const config = statusConfig[status] || statusConfig.info
  const StatusIcon = config.icon
  const Icon = iconMap[icon] || Sparkles

  return (
    <div className={`rounded-2xl border bg-gradient-to-br ${config.accent} p-5 shadow-[0_18px_50px_rgba(0,0,0,0.28)] backdrop-blur-md`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/10">
            <Icon size={18} />
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.24em] text-gray-300">{category}</div>
            <div className="mt-1 text-lg font-semibold text-white">{title}</div>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-black/25 px-3 py-1 text-xs font-medium text-white/90 ring-1 ring-white/10">
          <StatusIcon size={14} />
          {config.label}
        </div>
      </div>

      <p className="mt-4 text-sm leading-6 text-gray-200">{detail}</p>

      <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-xl bg-black/20 p-3 ring-1 ring-white/10">
          <div className="text-gray-400">Business impact</div>
          <div className="mt-1 font-semibold text-white">{impact}</div>
        </div>
        <div className="rounded-xl bg-black/20 p-3 ring-1 ring-white/10">
          <div className="text-gray-400">Confidence</div>
          <div className="mt-1 font-semibold text-white">{confidence}%</div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-gray-300">
        <span>{trend}</span>
        <span className="rounded-full bg-white/10 px-3 py-1 text-white/90">AI verified</span>
      </div>
    </div>
  )
}