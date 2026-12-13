import React from 'react'
import { Download, Info } from 'lucide-react'
import { DOWNLOAD_LINKS } from '../../data/cliplyData'

export default function DownloadSection() {
  return (
    <section id="download" className="relative z-10 py-20 px-5">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-mono uppercase tracking-wider text-[#D7F23A]">
            Download Cliply {DOWNLOAD_LINKS.version}
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Ready for macOS & Windows
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-400">
            Install in seconds and keep your clipboard history safe across days and restarts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* macOS Card */}
          <div className="bento-card rounded-2xl p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">macOS</h3>
                <span className="text-xs font-mono text-zinc-400 bg-white/5 px-2.5 py-1 rounded">
                  {DOWNLOAD_LINKS.mac.arch}
                </span>
              </div>
              <p className="mt-2 text-sm text-zinc-400">
                Native arm64 `.dmg` installer with menu bar quick access and screenshot folder
                import.
              </p>

              <a
                href={DOWNLOAD_LINKS.mac.url}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#D7F23A] hover:bg-[#E2FA52] text-[#090A0C] font-semibold text-sm transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download {DOWNLOAD_LINKS.mac.filename}</span>
              </a>
            </div>

            <div className="mt-5 p-3.5 rounded-xl bg-[#0D0E12] border border-white/[0.06] flex items-start gap-2.5 text-xs text-zinc-400">
              <Info className="w-4 h-4 text-[#D7F23A] shrink-0 mt-0.5" />
              <span>
                First launch tip: Drag Cliply to <strong>Applications</strong>, then go to{' '}
                <strong>System Settings → Privacy & Security → Open Anyway</strong>.
              </span>
            </div>
          </div>

          {/* Windows Card */}
          <div className="bento-card rounded-2xl p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">Windows</h3>
                <span className="text-xs font-mono text-zinc-400 bg-white/5 px-2.5 py-1 rounded">
                  {DOWNLOAD_LINKS.windows.arch}
                </span>
              </div>
              <p className="mt-2 text-sm text-zinc-400">
                Standard `.exe` installer with custom directory selection, system tray access, and
                encrypted local storage.
              </p>

              <a
                href={DOWNLOAD_LINKS.windows.url}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#1A1D24] hover:bg-[#232730] text-white border border-white/10 font-semibold text-sm transition-colors"
              >
                <Download className="w-4 h-4 text-[#D7F23A]" />
                <span>Download {DOWNLOAD_LINKS.windows.filename}</span>
              </a>
            </div>

            <div className="mt-5 p-3.5 rounded-xl bg-[#0D0E12] border border-white/[0.06] flex items-start gap-2.5 text-xs text-zinc-400">
              <Info className="w-4 h-4 text-[#D7F23A] shrink-0 mt-0.5" />
              <span>
                If Windows SmartScreen shows a prompt on first run, click{' '}
                <strong>More info → Run anyway</strong> to complete setup.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
