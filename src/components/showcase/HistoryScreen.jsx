import React, { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { SAMPLE_CLIPS } from '../../data/cliplyData'

const FILTERS = ['All', 'Link', 'Screenshot', 'Code', 'Text', 'File']

export default function HistoryScreen({ selectedApp }) {
  const [activeId, setActiveId] = useState(2)
  const [filter, setFilter] = useState('All')
  const [copiedId, setCopiedId] = useState(null)

  const filtered = SAMPLE_CLIPS.filter((item) => {
    const matchesType = filter === 'All' || item.type === filter
    const matchesApp = !selectedApp || item.meta.toLowerCase().includes(selectedApp.toLowerCase())
    return matchesType && matchesApp
  })

  const handleCopy = (item) => {
    setActiveId(item.id)
    setCopiedId(item.id)
    navigator.clipboard?.writeText(item.content).catch(() => {})
    setTimeout(() => setCopiedId(null), 1500)
  }

  return (
    <div className="rounded-2xl bg-[#111317] border border-white/10 shadow-2xl overflow-hidden">
      {/* Window bar + quick filter pills */}
      <div className="px-4 py-3 border-b border-white/[0.06] flex flex-wrap items-center justify-between gap-2 bg-[#14161B]">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-zinc-700" />
          <span className="w-3 h-3 rounded-full bg-zinc-700" />
          <span className="w-3 h-3 rounded-full bg-zinc-700" />
          <span className="ml-2 text-xs font-mono text-zinc-500">
            {selectedApp ? `Filtered by ${selectedApp}` : 'Persistent History · No 24h limit'}
          </span>
        </div>

        <div className="flex items-center gap-1">
          {FILTERS.map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                filter === tab
                  ? 'bg-[#D7F23A] text-[#090A0C]'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Clip rows matching your exact dark/lime UI */}
      <div className="p-3.5 space-y-2.5">
        {filtered.length === 0 ? (
          <div className="py-10 text-center text-sm text-zinc-500">
            No clips match this filter. Click "All" or clear the app filter.
          </div>
        ) : (
          filtered.map((item) => {
            const isSelected = activeId === item.id
            const isCopied = copiedId === item.id

            return (
              <button
                key={item.id}
                onClick={() => handleCopy(item)}
                className={`w-full text-left px-4 py-3.5 rounded-xl flex items-center justify-between gap-4 transition-all ${
                  isSelected
                    ? 'bg-[#171A20] border border-[#D7F23A] shadow-[0_0_20px_rgba(215,242,58,0.08)]'
                    : 'bg-[#14161B] border border-white/[0.06] hover:border-white/15'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="shrink-0 px-3 py-1 rounded-full bg-[#1F232B] text-zinc-300 text-xs font-medium min-w-[88px] text-center">
                    {item.type}
                  </span>
                  <span className="truncate text-sm sm:text-base text-zinc-100 font-normal">
                    {item.content}
                  </span>
                </div>

                <div className="shrink-0 flex items-center gap-3">
                  <span className="hidden sm:inline-block text-[11px] font-mono text-[#D7F23A]/80 bg-[#D7F23A]/10 px-2 py-0.5 rounded">
                    {item.daysAgo}
                  </span>
                  <span className="text-xs text-zinc-500">{item.meta}</span>
                  <span className="text-zinc-400">
                    {isCopied ? (
                      <Check className="w-4 h-4 text-[#D7F23A]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 opacity-60" />
                    )}
                  </span>
                </div>
              </button>
            )
          })
        )}
      </div>
    </div>
  )
}
