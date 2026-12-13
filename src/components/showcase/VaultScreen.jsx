import React, { useState } from 'react'
import { Check, Eye, EyeOff } from 'lucide-react'
import { VAULT_ENTRY } from '../../data/cliplyData'

export default function VaultScreen() {
  const [copiedKey, setCopiedKey] = useState(null)
  const [showSecret, setShowSecret] = useState(false)

  const copyField = (field) => {
    setCopiedKey(field.id)
    navigator.clipboard?.writeText(field.value).catch(() => {})
    setTimeout(() => setCopiedKey(null), 1500)
  }

  return (
    <div className="rounded-2xl bg-[#0D0E12] border border-white/10 p-6 sm:p-10 flex items-center justify-center">
      <div className="w-full max-w-2xl rounded-2xl bg-[#111317] border border-white/[0.08] p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-xl font-bold text-white">{VAULT_ENTRY.title}</h3>
          <span className="text-xs font-mono text-[#D7F23A] bg-[#D7F23A]/10 px-2.5 py-1 rounded-md">
            SQLCipher Encrypted
          </span>
        </div>

        <div className="space-y-3">
          {VAULT_ENTRY.fields.map((field) => {
            const displayValue =
              field.secret && !showSecret ? '••••••••••' : field.value
            const isCopied = copiedKey === field.id

            return (
              <div
                key={field.id}
                className="flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl bg-[#14161B] border border-white/[0.06]"
              >
                <div className="flex items-center gap-3 min-w-0 text-sm sm:text-base">
                  <span className="text-zinc-400 font-medium shrink-0">{field.label}</span>
                  <span className="text-zinc-200 truncate font-mono text-sm">
                    {displayValue}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {field.secret && (
                    <button
                      type="button"
                      onClick={() => setShowSecret((s) => !s)}
                      aria-label="Toggle password visibility"
                      className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5"
                    >
                      {showSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => copyField(field)}
                    className="px-3.5 py-1.5 rounded-lg bg-[#1E2128] hover:bg-[#272B34] text-zinc-200 text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#D7F23A]" />
                        <span className="text-[#D7F23A]">Copied</span>
                      </>
                    ) : (
                      <span>Copy</span>
                    )}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
