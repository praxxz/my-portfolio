'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import DotMatrix from '../components/DotMatrix'

type Mode = 'automate' | 'embed' | 'build'

const modes: Record<
  Mode,
  {
    index: string
    label: string
    canvasTag: string
    headline: string
    copy: string
  }
> = {
  automate: {
    index: '01 / 03',
    label: 'Automate',
    canvasTag: 'CONTROL',
    headline: 'Give machines deterministic logic.',
    copy: 'Exposure to PLC, Hydraulics, LabVIEW, and Control Systems — tested under competition pressure at India Automation Games 2026 (Rank 28th).',
  },
  embed: {
    index: '02 / 03',
    label: 'Embed',
    canvasTag: 'TELEMETRY',
    headline: 'Sense, process, and actuate in real time.',
    copy: 'Architecting ESP32 and Arduino UNO nodes with I2S MEMS audio, UART NEO-6M GPS, IR flame sensors, DC/servo control, and LoRa/Wi-Fi telemetry.',
  },
  build: {
    index: '03 / 03',
    label: 'Build',
    canvasTag: 'SOFTWARE',
    headline: 'Ship full-stack interfaces when needed.',
    copy: 'Backed by hands-on internship experience building MERN-stack web apps (React.js, Next.js), REST APIs, and cross-platform Flutter apps.',
  },
}

export default function About() {
  const [mode, setMode] = useState<Mode>('automate')
  const current = modes[mode]

  const scrollToWork = () => {
    const el = document.getElementById('work')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="about" className="bg-obsidian py-20 md:py-28 px-6 sm:px-10 lg:px-16 border-b border-white/[0.1]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/[0.1] mb-14">
          <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.16em] text-ash">
            <span className="w-2 h-2 bg-terra inline-block" />
            <span>01 / THE ENGINEER BEHIND THE WORK</span>
          </div>
          <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-dim">
            AUTOMATION &amp; EMBEDDED &middot; FULL-STACK
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-white/[0.1] bg-surface p-5">
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-dim mb-3">
                <span>{current.index}</span>
                <span className="text-terra">{current.canvasTag}</span>
              </div>
              <DotMatrix mode={mode} />
            </div>

            <div className="grid grid-cols-3 gap-2" role="tablist" aria-label="Engineering focus areas">
              {(['automate', 'embed', 'build'] as Mode[]).map((key) => {
                const active = mode === key
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setMode(key)}
                    className={`py-2.5 px-3 text-[12px] font-mono uppercase tracking-wider border transition-colors ${
                      active
                        ? 'bg-tabactive text-obsidian border-tabactive font-semibold'
                        : 'bg-surface text-ash border-white/[0.1] hover:text-bone hover:border-white/25'
                    }`}
                  >
                    {modes[key].label} &#8599;
                  </button>
                )
              })}
            </div>

            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="pt-2"
            >
              <h3 className="font-serif text-2xl text-bone mb-2">
                {current.headline}
              </h3>
              <p className="text-[14px] text-ash leading-relaxed">
                {current.copy}
              </p>
            </motion.div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.06] tracking-[-0.02em] text-bone font-normal">
              Hardware is the foundation.{' '}
              <span className="italic font-light text-bone/90">
                Real-world reliability is the point.
              </span>
            </h2>

            <p className="text-[16px] text-ash leading-[1.75]">
              I&apos;m a third-year Computer Engineering student with an{' '}
              <strong className="text-bone font-medium">
                Automation &amp; Robotics Minor
              </strong>{' '}
              at VPM&apos;s College of Engineering, Thane. My focus has shifted decisively toward{' '}
              <strong className="text-bone font-medium">
                industrial automation, embedded systems, and safety robotics
              </strong>{' '}
              — building hardware that solves tangible problems in mining, fire safety, and emergency response.
            </p>

            <p className="text-[16px] text-ash leading-[1.75]">
              Alongside hardware engineering, I bring practical software delivery from my{' '}
              <strong className="text-bone font-medium">
                Junior Developer Internship at Skaizon Solutions
              </strong>{' '}
              (MERN &amp; Flutter) and mentor{' '}
              <strong className="text-bone font-medium">50+ students</strong> in Science, Maths, and CS.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={scrollToWork}
                className="text-[13px] font-body text-bone underline underline-offset-4 decoration-white/30 hover:decoration-terra hover:text-terra transition-colors"
              >
                Inspect my hardware systems &#8599;
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
