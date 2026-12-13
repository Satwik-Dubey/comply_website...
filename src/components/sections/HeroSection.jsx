import React, { useEffect, useState } from 'react'
import { Download, ShieldCheck, Command } from 'lucide-react'
import { DOWNLOAD_LINKS } from '../../data/cliplyData'
import AppShowcase from '../showcase/AppShowcase'

export default function HeroSection() {
  const [detectedOS, setDetectedOS] = useState('mac')

  useEffect(() => {
    if (typeof navigator !== 'undefined' && /Win/i.test(navigator.userAgent)) {
      setDetectedOS('windows')
    }
  }, [])

  const primary = detectedOS === 'windows' ? DOWNLOAD_LINKS.windows : DOWNLOAD_LINKS.mac
  const secondary = detectedOS === 'windows' ? DOWNLOAD_LINKS.mac : DOWNLOAD_LINKS.windows

  return (
    <section className="relative z-10 pt-16 pb-12 px-5">
      <div className="max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D7F23A]/10 border border-[#D7F23A]/30 text-[#D7F23A] text-xs font-mono mb-6">
          <Command className="w-3.5 h-3.5" />
          <span>Local-first clipboard & screenshot memory</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-[1.08]">
          Never lose <span className="text-[#D7F23A]">what you copy.</span>
        </h1>

        <p className="mt-5 max-w-2xl mx-auto text-base sm:text-lg text-zinc-400 leading-relaxed">
          Cliply saves everything you copy and screenshot, sorts it, and keeps it on your
          computer until you delete it.
        </p>

        <p className="mt-2.5 text-sm sm:text-base font-mono text-zinc-200 tracking-tight">
          Press a shortcut, find it, paste it.
        </p>

        {/* Primary & Secondary OS Download Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <a
            href={primary.url}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#D7F23A] hover:bg-[#E2FA52] text-[#090A0C] font-semibold text-sm shadow-[0_0_32px_rgba(215,242,58,0.25)] transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Download for {primary.platform}</span>
          </a>

          <a
            href={secondary.url}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#14161B] hover:bg-[#1B1E25] text-zinc-200 border border-white/10 font-medium text-sm transition-all"
          >
            <Download className="w-4 h-4 text-zinc-400" />
            <span>Download for {secondary.platform}</span>
          </a>
        </div>

        <div className="mt-4 flex items-center justify-center gap-4 text-xs text-zinc-500">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D7F23A]" />
            Free & Open Source ({DOWNLOAD_LINKS.version})
          </span>
          <span>·</span>
          <span>100% Offline SQLCipher Encryption</span>
        </div>

        <AppShowcase />
      </div>
    </section>
  )
}
