'use client'

import { useState } from 'react'
import { Pause, Play } from 'lucide-react'

const capabilities = [
  'INDUSTRIAL AUTOMATION',
  'EMBEDDED SYSTEMS & IOT',
  'ROBOTICS & CONTROL SYSTEMS',
  'PLC & HYDRAULICS',
  'LABVIEW',
  'ESP32 & ARDUINO UNO',
  'I2S • UART • LORA TELEMETRY',
  'C / C++ / PYTHON',
  'MERN STACK & FLUTTER (BACKUP)',
]

export default function Marquee() {
  const [paused, setPaused] = useState(false)
  const content = capabilities.join('  //  ') + '  //  '

  return (
    <div className="w-full bg-panel/80 border-y border-white/[0.08] py-2.5 px-4 flex items-center gap-3">
      <button
        type="button"
        onClick={() => setPaused((prev) => !prev)}
        aria-label={paused ? 'Play capability ticker' : 'Pause capability ticker'}
        className="shrink-0 w-7 h-7 rounded-md border border-white/10 bg-white/[0.03] hover:border-amber/40 flex items-center justify-center text-warmgray hover:text-amber transition-colors"
      >
        {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
      </button>

      <div
        className="flex-1 overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          className="flex whitespace-nowrap animate-marquee"
          style={{ animationPlayState: paused ? 'paused' : 'running' }}
        >
          <span className="text-[11px] tracking-[0.18em] uppercase text-warmgray font-mono shrink-0">
            {content}
          </span>
          <span
            className="text-[11px] tracking-[0.18em] uppercase text-warmgray font-mono shrink-0"
            aria-hidden="true"
          >
            {content}
          </span>
        </div>
      </div>
    </div>
  )
}
