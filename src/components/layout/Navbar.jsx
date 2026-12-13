import React from 'react'
import { Download } from 'lucide-react'
import CliplyLogo from '../ui/CliplyLogo'
import { DOWNLOAD_LINKS } from '../../data/cliplyData'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#090A0C]/80 border-b border-white/[0.07]">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <a href="#" aria-label="Cliply Home">
          <CliplyLogo size="sm" />
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
          <a href="#the-problem" className="hover:text-white transition-colors">
            The Problem
          </a>
          <a href="#features" className="hover:text-white transition-colors">
            Features
          </a>
          <a href="#how-it-works" className="hover:text-white transition-colors">
            How It Works
          </a>
          <a href="#download" className="hover:text-white transition-colors">
            Download
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={DOWNLOAD_LINKS.repo}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex text-xs font-mono text-zinc-400 hover:text-white px-3 py-1.5 rounded-lg border border-white/10 transition-colors"
          >
            {DOWNLOAD_LINKS.version}
          </a>
          <a
            href="#download"
            className="inline-flex items-center gap-2 bg-[#D7F23A] hover:bg-[#E2FA52] text-[#090A0C] font-semibold text-sm px-4 py-2 rounded-xl transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Get Cliply</span>
          </a>
        </div>
      </div>
    </header>
  )
}
