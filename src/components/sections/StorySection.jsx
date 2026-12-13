import React from 'react'
import { STORY_POINTS } from '../../data/cliplyData'

export default function StorySection() {
  return (
    <section id="the-problem" className="relative z-10 py-20 px-5">
      <div className="max-w-5xl mx-auto">
        <div className="bento-card rounded-3xl p-8 sm:p-12">
          <div className="max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#D7F23A]">
              THE PROBLEM
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-5xl font-bold text-white tracking-tight">
              The clipboard forgets.
            </h2>
            <p className="mt-4 text-zinc-300 text-base sm:text-lg leading-relaxed">
              Your computer keeps one copied thing at a time. The next copy replaces it, and
              screenshots pile up in a folder with names you can’t search. Cliply keeps all of it,
              organized, so Friday’s you can find what Monday’s you copied.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {STORY_POINTS.map((point) => (
              <div
                key={point.tag}
                className="rounded-2xl bg-[#0D0E12]/90 border border-white/[0.06] p-6"
              >
                <span className="inline-block text-xs font-mono text-[#D7F23A] bg-[#D7F23A]/10 px-2.5 py-1 rounded-md">
                  {point.tag}
                </span>
                <h3 className="mt-4 text-base font-semibold text-white leading-snug">
                  {point.title}
                </h3>
                <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
