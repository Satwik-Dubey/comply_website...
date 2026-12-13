import React, { useState } from 'react'
import CliplyLogo from '../ui/CliplyLogo'

export default function LockScreen({ onUnlock }) {
  const [password, setPassword] = useState('••••••••••••')
  const [hint, setHint] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    onUnlock()
  }

  return (
    <div className="rounded-2xl bg-[#0D0E12] border border-white/10 p-8 sm:p-12 relative overflow-hidden flex items-center justify-center">
      {/* Radial olive-lime glow matching your screenshot */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full opacity-25 blur-[90px]"
        style={{ background: 'radial-gradient(circle, #D7F23A 0%, transparent 70%)' }}
      />

      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-md rounded-2xl bg-[#111317] border border-white/[0.08] p-7 sm:p-8 shadow-2xl"
      >
        <CliplyLogo size="md" />

        <h3 className="mt-6 text-2xl font-bold text-white tracking-tight">Welcome back</h3>
        <p className="mt-1.5 text-sm text-zinc-400">Enter your password to open Cliply.</p>

        <div className="mt-5">
          <label className="block text-xs font-semibold text-zinc-200 mb-2">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-[#191C23] border-2 border-[#D7F23A] text-white text-sm focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="mt-5 w-full py-3 rounded-full bg-[#D7F23A] hover:bg-[#E2FA52] text-[#090A0C] font-semibold text-sm transition-colors"
        >
          Unlock
        </button>

        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => setHint((prev) => !prev)}
            className="text-xs text-zinc-400 underline hover:text-zinc-200"
          >
            Forgot your password?
          </button>
          {hint && (
            <p className="mt-2 text-xs text-[#D7F23A]">
              Tip: Click "Unlock" above to preview your encrypted Secret Vault!
            </p>
          )}
        </div>
      </form>
    </div>
  )
}
