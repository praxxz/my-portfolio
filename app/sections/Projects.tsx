'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Flame, Activity, Radio, Plus, Minus } from 'lucide-react'
import HardwareLab from '../components/HardwareLab'

interface HardwareProject {
  id: string
  category: string
  title: string
  subtitle: string
  status: string
  summary: string
  architecture: string
  details: string[]
  tags: string[]
  link?: string
  linkLabel?: string
  icon: typeof Flame
}

const hardwareProjects: HardwareProject[] = [
  {
    id: '01',
    category: '01 Robotics & Control',
    title: 'Fire Ends Here',
    subtitle: 'Arduino-Based Fire Extinguisher Vehicle',
    status: 'Completed • 1st Prize (College Level)',
    summary:
      'Autonomous fire-fighting robot on Arduino UNO that detects flames with IR sensors, navigates toward the fire via DC motors, and aims a servo-controlled water-spraying mechanism to suppress it.',
    architecture: 'IR Flame Sensors → Arduino UNO → Motor Driver + DC Motors → Servo Water Nozzle',
    details: [
      'Integrated flame sensing, autonomous navigation, motor driver control, and extinguishing logic.',
      'Custom 3D-printed structural parts house the water tank and onboard electronics.',
    ],
    tags: ['Arduino UNO', 'IR Flame Sensors', 'DC & Servo Motors', '3D Printing', 'C++'],
    link: 'https://drive.google.com/drive/folders/1RjJmcWJsFsFXpJ9Fo9sTrsAGTt50tn4T',
    linkLabel: 'Photos & Videos',
    icon: Flame,
  },
  {
    id: '02',
    category: '02 Industrial IoT',
    title: 'SentinelX',
    subtitle: 'AI-Powered Conveyor Belt Joint Monitoring',
    status: 'Design Stage • Consolation Prize',
    summary:
      'IoT early-warning system designed to detect joint degradation on iron ore mining conveyor belts and reduce unexpected rupture and downtime.',
    architecture: 'Accel + Piezo Mic + IR Temp → ESP32 → LoRa / Wi-Fi → 0–100 Joint Health Index',
    details: [
      'ESP32 sensing node combining accelerometer (vibration), piezo/contact mic (acoustic impact), and non-contact IR temperature sensor inside a retrofit clamp-on IP65 enclosure.',
      'Proposed AI/ML pipeline (feature extraction, adaptive baseline learning, anomaly detection) for failure-risk alerts.',
    ],
    tags: ['ESP32', 'LoRa / Wi-Fi', 'IP65 Retrofit', 'AI/ML Pipeline'],
    icon: Activity,
  },
  {
    id: '03',
    category: '03 Embedded Safety',
    title: 'ScreamNet',
    subtitle: 'ESP32 Scream Detection & GPS Alert Device',
    status: 'Prototype / v2 Wearable in Development',
    summary:
      'Embedded safety device that captures distress audio and attaches GPS coordinates when a person cannot call for help manually.',
    architecture: 'INMP441 MEMS Mic (I2S) + NEO-6M GPS (UART) → ESP32 → Alert Transmission',
    details: [
      'Selected and architected hardware: INMP441 MEMS microphone over I2S and NEO-6M GPS over UART with ESP32 as central controller.',
      'Reworking into a wearable v2 to resolve power and connectivity limits of the first prototype.',
    ],
    tags: ['ESP32', 'I2S (INMP441)', 'UART (NEO-6M GPS)', 'Embedded C++'],
    icon: Radio,
  },
]

const softwareProjects = [
  {
    id: '04 / FULL-STACK WEB',
    title: 'TripMate',
    tag: 'AI Travel & Rentals',
    desc: 'AI-based travel booking platform for verified vehicle rentals with smart route suggestions (React, Node.js, MongoDB).',
    link: 'https://tripmate-ride-hub.lovable.app/',
  },
  {
    id: '05 / FRONTEND APP',
    title: 'SoundWave',
    tag: 'Music Streaming',
    desc: 'Spotify-inspired music streaming web application with playlist management and smooth playback.',
    link: 'https://sound-wave-sigma.vercel.app/',
  },
]

export default function Projects() {
  const [expandedId, setExpandedId] = useState<string | null>('01')

  const featured = hardwareProjects[0]
  const secondary = hardwareProjects.slice(1)
  const FeaturedIcon = featured.icon

  return (
    <section id="work" className="bg-obsidian py-20 md:py-28 px-6 sm:px-10 lg:px-16 border-b border-white/[0.1]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/[0.1] mb-14">
          <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.16em] text-ash">
            <span className="w-2 h-2 bg-terra inline-block" />
            <span>02 / SELECTED WORK</span>
          </div>
          <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-dim">
            AUTOMATION &amp; EMBEDDED SYSTEMS
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <h2 className="lg:col-span-7 font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.04] tracking-[-0.02em] text-bone font-normal">
            Ideas are a start.{' '}
            <span className="italic font-light">This is the engineering.</span>
          </h2>
          <p className="lg:col-span-5 text-[15px] text-ash leading-relaxed">
            Hardware prototypes, industrial IoT architectures, and full-stack web &amp; mobile builds — engineered from datasheet to deployment.
          </p>
        </div>

        <HardwareLab />

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-16 mb-14 border-b border-white/[0.1]"
        >
          <div className="lg:col-span-7 border border-white/[0.1] bg-surface p-6 sm:p-8 relative group">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-dim mb-6">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-terra" />
                <span>HARDWARE SCHEMATIC // {featured.id}</span>
              </div>
              <span className="text-bone">{featured.status}</span>
            </div>

            <div className="border border-white/[0.08] bg-obsidian p-5 sm:p-6 mb-6">
              <div className="flex items-center gap-3 mb-3">
                <FeaturedIcon className="w-5 h-5 text-terra" strokeWidth={1.6} />
                <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-ash">
                  Signal &amp; Actuation Flow
                </span>
              </div>
              <p className="font-mono text-[13px] sm:text-[14px] text-bone leading-relaxed">
                {featured.architecture}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {featured.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-mono text-ash px-2.5 py-1 border border-white/[0.08] bg-obsidian"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-ash">
              {featured.category}
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-bone">
              {featured.title}
            </h3>
            <p className="text-[15px] text-ash leading-relaxed">
              {featured.summary}
            </p>
            <ul className="space-y-2 pt-1">
              {featured.details.map((d, i) => (
                <li key={i} className="text-[13px] text-dim leading-relaxed flex items-start gap-2">
                  <span className="text-terra mt-0.5">&mdash;</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            {featured.link && (
              <div className="pt-2">
                <a
                  href={featured.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13px] font-body text-bone underline underline-offset-4 decoration-white/30 hover:decoration-terra hover:text-terra transition-colors"
                >
                  {featured.linkLabel} &#8599;
                </a>
              </div>
            )}
          </div>
        </motion.article>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-16 mb-14 border-b border-white/[0.1]">
          {secondary.map((project) => {
            const Icon = project.icon
            const isOpen = expandedId === project.id
            return (
              <article
                key={project.id}
                className="border border-white/[0.1] bg-surface p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.15em] text-dim mb-5">
                    <span>{project.category}</span>
                    <Icon className="w-4 h-4 text-terra" strokeWidth={1.6} />
                  </div>

                  <h3 className="font-serif text-3xl text-bone mb-2">
                    {project.title}
                  </h3>
                  <p className="text-[12px] font-mono text-terra mb-4">
                    {project.status}
                  </p>
                  <p className="text-[14px] text-ash leading-relaxed mb-6">
                    {project.summary}
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : project.id)}
                    className="w-full flex items-center justify-between py-3 border-t border-white/[0.08] text-[12px] font-mono uppercase tracking-wider text-bone hover:text-terra transition-colors"
                  >
                    <span>Inside the architecture</span>
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </button>

                  {isOpen && (
                    <div className="pt-3 pb-4 space-y-3 border-t border-white/[0.06]">
                      <p className="text-[12px] font-mono text-bone bg-obsidian border border-white/[0.08] p-3">
                        {project.architecture}
                      </p>
                      <ul className="space-y-1.5">
                        {project.details.map((d, i) => (
                          <li key={i} className="text-[13px] text-dim leading-relaxed flex items-start gap-2">
                            <span className="text-terra">&mdash;</span>
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono text-dim px-2 py-1 border border-white/[0.08]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <div>
          <span className="block text-[10px] font-mono uppercase tracking-[0.18em] text-dim mb-4">
            MORE WAYS I BUILD (WEB &amp; MOBILE)
          </span>
          <div className="divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
            {softwareProjects.map((item) => (
              <a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
              >
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="text-[11px] font-mono text-dim">{item.id}</span>
                  <h4 className="font-serif text-2xl text-bone group-hover:text-terra transition-colors">
                    {item.title}
                  </h4>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 border border-white/15 text-ash">
                    {item.tag}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <p className="text-[13px] text-dim max-w-md hidden lg:block">
                    {item.desc}
                  </p>
                  <span className="text-bone group-hover:text-terra font-mono text-sm transition-colors">
                    &#8599;
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
