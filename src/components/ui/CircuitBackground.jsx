import React from 'react'

export default function CircuitBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {/* Subtle lime ambient radial glow */}
      <div
        className="absolute top-[-140px] left-1/2 -translate-x-1/2 w-[880px] h-[520px] rounded-full opacity-20 blur-[140px]"
        style={{ background: 'radial-gradient(circle, #D7F23A 0%, transparent 70%)' }}
      />

      {/* Architectural circuit-trace SVG */}
      <svg
        className="w-full h-full opacity-[0.14]"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Center spine */}
        <line x1="720" y1="0" x2="720" y2="900" stroke="#D7F23A" strokeDasharray="4 6" strokeWidth="1" />

        {/* Left symmetric traces */}
        <path
          d="M 520 0 V 140 L 440 220 V 480 L 340 580 V 900"
          stroke="#FFFFFF"
          strokeWidth="1.2"
        />
        <path
          d="M 380 0 V 190 L 260 310 V 640 L 180 720 V 900"
          stroke="#FFFFFF"
          strokeWidth="1"
        />
        <circle cx="440" cy="220" r="4" fill="#D7F23A" />
        <circle cx="340" cy="580" r="4" fill="#D7F23A" />

        {/* Right symmetric traces */}
        <path
          d="M 920 0 V 140 L 1000 220 V 480 L 1100 580 V 900"
          stroke="#FFFFFF"
          strokeWidth="1.2"
        />
        <path
          d="M 1060 0 V 190 L 1180 310 V 640 L 1260 720 V 900"
          stroke="#FFFFFF"
          strokeWidth="1"
        />
        <circle cx="1000" cy="220" r="4" fill="#D7F23A" />
        <circle cx="1100" cy="580" r="4" fill="#D7F23A" />
      </svg>
    </div>
  )
}
