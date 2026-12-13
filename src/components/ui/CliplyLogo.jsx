import React from 'react'

export default function CliplyLogo({ size = 'md', showWordmark = true }) {
  const dimensions = size === 'sm' ? 'w-7 h-7 rounded-lg' : 'w-9 h-9 rounded-xl'
  const iconSize = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${dimensions} bg-[#D7F23A] flex items-center justify-center shadow-[0_0_24px_rgba(215,242,58,0.28)]`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#090A0C"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`${iconSize} -rotate-12`}
        >
          <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />
        </svg>
      </div>
      {showWordmark && (
        <span className="font-bold tracking-tight text-white text-lg">Cliply</span>
      )}
    </div>
  )
}
