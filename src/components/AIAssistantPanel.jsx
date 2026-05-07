import React from 'react'
import { Bot, MessageSquare, Mic, Sparkles } from 'lucide-react'

export default function AIAssistantPanel({ title, subtitle, messages = [], prompts = [] }) {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.3)] backdrop-blur-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-gray-300">
            <Bot size={14} />
            AI Assistant
          </div>
          <h3 className="mt-2 text-2xl font-semibold text-white">{title}</h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-300">{subtitle}</p>
        </div>
        <div className="rounded-2xl bg-emerald-400/15 px-4 py-2 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-300/20">
          Live advisory mode
        </div>
      </div>

      <div className="mt-5 space-y-3">
        {messages.map((item) => (
          <div key={item.id} className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gray-400">
              <MessageSquare size={13} />
              {item.title}
            </div>
            <p className="mt-2 text-sm leading-6 text-gray-200">{item.message}</p>
          </div>
        ))}
      </div>

      {prompts.length > 0 && (
        <div className="mt-5">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-gray-400">
            <Sparkles size={13} />
            Suggested prompts
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {prompts.map((prompt) => (
              <button key={prompt} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-200 transition hover:border-white/25 hover:bg-white/10">
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-5 flex items-center justify-between rounded-2xl bg-gradient-to-r from-white/10 to-white/5 px-4 py-3 text-sm text-gray-200 ring-1 ring-white/10">
        <span>Ready to summarize patterns, predict costs, or recommend actions.</span>
        <Mic size={16} className="text-elred" />
      </div>
    </section>
  )
}