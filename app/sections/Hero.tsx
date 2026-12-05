'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

const metrics = [
  {
    number: '28',
    suffix: 'th',
    label: 'rank at India Automation Games 2026 across PLC, Hydraulics, Robotics & LabVIEW',
  },
  {
    number: '1',
    suffix: 'st',
    label: 'prize at college level for Fire Ends Here autonomous Arduino extinguisher robot',
  },
  {
    number: '50',
    suffix: '+',
    label: 'students mentored in Science, Mathematics & Computer Science alongside engineering',
  },
]

export default function Hero() {
  const scrollToWork = () => {
    const el = document.getElementById('work')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="top" className="relative bg-obsidian">
      <div className="relative min-h-screen flex flex-col justify-between px-6 sm:px-10 lg:px-16 pt-24 pb-8 overflow-hidden">
        <div className="absolute inset-x-0 top-14 sm:inset-0 flex items-start sm:items-center justify-center pointer-events-none">
          <div
            className="relative w-full max-w-[360px] sm:max-w-[560px] h-[46vh] sm:h-[85vh] max-h-[760px]"
            style={{
              maskImage: 'radial-gradient(ellipse 72% 80% at 50% 40%, black 46%, transparent 96%)',
              WebkitMaskImage: 'radial-gradient(ellipse 72% 80% at 50% 40%, black 46%, transparent 96%)',
            }}
          >
            <div className="absolute inset-x-12 top-10 bottom-24 rounded-full bg-terra/15 blur-[90px]" />
            <Image
              src="/images/photo.jpg"
              alt="Prathamesh Tikone"
              fill
              priority
              className="object-cover object-top grayscale contrast-125 brightness-90"
            />
            <div className="absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-obsidian via-obsidian/85 to-transparent" />
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-ash">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-terra" />
            <span>AUTOMATION. EMBEDDED. ROBOTICS.</span>
          </div>
          <span className="hidden sm:inline text-dim">
            THANE, INDIA &middot; B.E. COMPUTER ENG. (A&amp;R MINOR)
          </span>
        </div>

        <div className="relative z-10 hidden md:flex flex-col gap-1.5 my-auto max-w-[200px]">
          <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-dim">
            01 / FOCUS
          </span>
          <span className="text-terra font-mono text-sm leading-none">+</span>
          <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-ash leading-relaxed pt-1">
            <p>INDUSTRIAL AUTOMATION</p>
            <p>EMBEDDED IOT</p>
            <p>FULL-STACK &amp; MOBILE</p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 text-center max-w-3xl mx-auto mt-auto pt-[32vh] sm:pt-0 mb-8 sm:mb-10 drop-shadow-[0_2px_16px_rgba(0,0,0,0.95)]"
        >
          <p
            className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] sm:tracking-[0.22em] text-bone mb-3"
            style={{
              WebkitTextStroke: '0.8px rgba(0, 0, 0, 0.85)',
              paintOrder: 'stroke fill',
              textShadow: '0 1px 6px rgba(0, 0, 0, 0.9)',
            }}
          >
            BUILDING SYSTEMS THAT SENSE, ACTUATE &amp; SHIP
          </p>

          <h1
            className="font-serif text-[44px] sm:text-7xl md:text-8xl lg:text-[96px] leading-[0.95] tracking-[-0.02em] text-bone font-normal"
            style={{
              WebkitTextStroke: '1.5px rgba(0, 0, 0, 0.85)',
              paintOrder: 'stroke fill',
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.9)',
            }}
          >
            Prathamesh <span className="italic font-light">Tikone</span>
          </h1>

          <p className="mt-4 sm:mt-5 text-[14px] sm:text-[17px] text-bone/85 max-w-xl mx-auto leading-relaxed">
            Computer Engineering student (Automation &amp; Robotics Minor) engineering embedded systems, industrial IoT telemetry, and autonomous robotic solutions.
          </p>

          <div className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={scrollToWork}
              className="rounded-full bg-bone text-obsidian px-5 sm:px-6 py-2.5 sm:py-3 text-[12px] sm:text-[13px] font-body font-medium hover:bg-terra hover:text-obsidian transition-colors"
            >
              Launch Hardware Lab &darr;
            </button>

            <a
              href="https://drive.google.com/file/d/1VQJ1DT0yz7UszkFN-cAU2X5sw_K3eFlJ/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] sm:text-[13px] font-body text-bone underline underline-offset-4 decoration-white/30 hover:decoration-terra hover:text-terra transition-colors"
            >
              Download Resume &#8599;
            </a>
          </div>
        </motion.div>

        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-dim">
          <div className="flex items-center gap-2">
            <span className="w-[2px] h-3 bg-terra" />
            <span className="sm:hidden">SCROLL &darr;</span>
            <span className="hidden sm:inline">SCROLL TO DISCOVER &darr;</span>
          </div>
          <span className="hidden sm:inline sm:mr-28">INDIA AUTOMATION GAMES &bull; #28</span>
        </div>
      </div>

      <div className="border-t border-b border-white/[0.1] bg-obsidian">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.1]">
          {metrics.map((m) => (
            <div key={m.number} className="py-8 md:px-8 first:md:pl-0 last:md:pr-0">
              <div className="font-serif text-5xl sm:text-6xl text-bone tracking-tight leading-none">
                {m.number}
                <span className="text-terra">{m.suffix}</span>
              </div>
              <p className="mt-3 text-[13px] text-ash leading-relaxed max-w-xs">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
