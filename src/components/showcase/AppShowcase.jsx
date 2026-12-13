import React, { useState } from 'react'
import { Globe, Terminal, Code2, Folder, Lock, History, KeyRound } from 'lucide-react'
import HistoryScreen from './HistoryScreen'
import LockScreen from './LockScreen'
import VaultScreen from './VaultScreen'

const TABS = [
  { id: 'history', label: 'Clipboard History', icon: History },
  { id: 'lock', label: 'Master Lock', icon: Lock },
  { id: 'vault', label: 'Secret Vault', icon: KeyRound },
]

const SOURCE_APPS = [
  { name: 'Chrome', icon: Globe },
  { name: 'Terminal', icon: Terminal },
  { name: 'VS Code', icon: Code2 },
  { name: 'Finder', icon: Folder },
]

export default function AppShowcase() {
  const [activeTab, setActiveTab] = useState('history')
  const [selectedApp, setSelectedApp] = useState(null)

  const toggleAppFilter = (appName) => {
    setActiveTab('history')
    setSelectedApp((prev) => (prev === appName ? null : appName))
  }

  return (
    <div className="mt-12">
      {/* Interactive screen switcher */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeTab === id
                ? 'bg-[#D7F23A] text-[#090A0C] shadow-[0_0_24px_rgba(215,242,58,0.25)]'
                : 'bg-[#13151A] text-zinc-400 border border-white/10 hover:text-white'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* Main hardware-style frame with flanking source app squircles */}
      <div className="relative max-w-5xl mx-auto flex items-center gap-4">
        {/* Left flanking source apps (desktop) */}
        <div className="hidden lg:flex flex-col gap-4">
          {SOURCE_APPS.slice(0, 2).map(({ name, icon: Icon }) => {
            const active = selectedApp === name
            return (
              <button
                key={name}
                onClick={() => toggleAppFilter(name)}
                title={`Filter clips from ${name}`}
                className={`w-14 h-14 rounded-2xl flex flex-col items-center justify-center gap-1 border transition-all ${
                  active
                    ? 'bg-[#D7F23A]/15 border-[#D7F23A] text-[#D7F23A]'
                    : 'bg-[#13151A] border-white/10 text-zinc-400 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-mono">{name}</span>
              </button>
            )
          })}
        </div>

        {/* Center active Cliply screen */}
        <div className="flex-1 min-w-0">
          {activeTab === 'history' && <HistoryScreen selectedApp={selectedApp} />}
          {activeTab === 'lock' && <LockScreen onUnlock={() => setActiveTab('vault')} />}
          {activeTab === 'vault' && <VaultScreen />}
        </div>

        {/* Right flanking source apps (desktop) */}
        <div className="hidden lg:flex flex-col gap-4">
          {SOURCE_APPS.slice(2, 4).map(({ name, icon: Icon }) => {
            const active = selectedApp === name
            return (
              <button
                key={name}
                onClick={() => toggleAppFilter(name)}
                title={`Filter clips from ${name}`}
                className={`w-14 h-14 rounded-2xl flex flex-col items-center justify-center gap-1 border transition-all ${
                  active
                    ? 'bg-[#D7F23A]/15 border-[#D7F23A] text-[#D7F23A]'
                    : 'bg-[#13151A] border-white/10 text-zinc-400 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-mono">{name}</span>
              </button>
            )
          })}
        </div>
      </div>

      <p className="text-center text-xs text-zinc-500 mt-4">
        Interactive preview: Click any row to copy, filter by app icon, or unlock the Vault.
      </p>
    </div>
  )
}
