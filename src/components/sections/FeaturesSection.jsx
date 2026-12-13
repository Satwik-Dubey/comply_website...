import React from 'react'
import { FEATURES } from '../../data/cliplyData'

export default function FeaturesSection() {
  return (
    <section id="features" className="relative z-10 py-16 px-5">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-mono uppercase tracking-wider text-[#D7F23A]">
            Core Capabilities
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Everything your default clipboard is missing
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((feat) => (
            <div key={feat.title} className="bento-card rounded-2xl p-6 transition-all">
              <span className="inline-block text-[11px] font-mono text-[#D7F23A] bg-[#D7F23A]/10 px-2.5 py-1 rounded-md">
                {feat.badge}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-white">{feat.title}</h3>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{feat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
