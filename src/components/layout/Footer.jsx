import React from 'react'
import CliplyLogo from '../ui/CliplyLogo'
import { DOWNLOAD_LINKS } from '../../data/cliplyData'

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.07] py-10 px-5 mt-20">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
        <div className="flex items-center gap-3">
          <CliplyLogo size="sm" />
          <span>· Built for what you need days later.</span>
        </div>

        <div className="flex items-center gap-6">
          {/* <a
            href={DOWNLOAD_LINKS.repo}
            target="_blank"
            rel="noreferrer"
            className="hover:text-zinc-300 transition-colors"
          >
            GitHub
          </a>
          <a
            href={`${DOWNLOAD_LINKS.repo}/releases`}
            target="_blank"
            rel="noreferrer"
            className="hover:text-zinc-300 transition-colors"
          >
            Releases ({DOWNLOAD_LINKS.version})
          </a> */}
          <span className="text-zinc-600">100% Local · SQLCipher Encrypted</span>
        </div>
      </div>
    </footer>
  )
}
