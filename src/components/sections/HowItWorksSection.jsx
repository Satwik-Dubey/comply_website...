import React from 'react'

const STEPS = [
  {
    step: '01',
    title: 'Copy naturally as you work',
    description:
      'Use Cmd+C or Ctrl+C across Chrome, VS Code, Terminal, or Finder. Cliply runs quietly in your menu bar or system tray and indexes every clip automatically.',
  },
  {
    step: '02',
    title: 'Come back hours or days later',
    description:
      'Need that error screenshot or documentation link from three days ago? Open Cliply, filter by Link, Screenshot, Code, or File, and copy it back in one click.',
  },
  {
    step: '03',
    title: 'Lock sensitive credentials in the Vault',
    description:
      'Store sensitive details like Net Banking logins behind your Master Password, encrypted locally with SQLCipher so nothing ever touches external servers.',
  },
]

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative z-10 py-16 px-5">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-mono uppercase tracking-wider text-[#D7F23A]">
            Workflow
          </span>
          <h2 className="mt-2 text-3xl font-bold text-white tracking-tight">
            Three steps to zero lost clips
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((item) => (
            <div key={item.step} className="bento-card rounded-2xl p-6">
              <span className="font-mono text-2xl font-bold text-[#D7F23A]">{item.step}</span>
              <h3 className="mt-3 text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
