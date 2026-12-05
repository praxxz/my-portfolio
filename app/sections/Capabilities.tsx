'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const pillars = [
  {
    id: '01',
    eyebrow: '01 / AUTOMATION & CONTROL',
    title: 'Design deterministic systems.',
    description:
      'From ladder logic and hydraulic circuits to LabVIEW instrumentation and closed-loop robotics — tested competitively at India Automation Games 2026 (Rank 28th).',
    skills: 'PLC · Hydraulics · LabVIEW · Control Systems · Robotics · 3D-Printed Enclosures',
    steps: [
      { num: '01', title: 'Define the constraint', desc: 'Map industrial failure modes, safety limits, and mechanical constraints.' },
      { num: '02', title: 'Model the control loop', desc: 'Structure deterministic sensing, actuation, and fail-safe states.' },
      { num: '03', title: 'Test under load', desc: 'Validate timing, power, and mechanical tolerances in the real world.' },
    ],
  },
  {
    id: '02',
    eyebrow: '02 / EMBEDDED & IOT',
    title: 'Connect sensors to action.',
    description:
      'Architecting microcontroller nodes around ESP32 and Arduino UNO — interfacing I2S digital microphones, UART GPS modules, IR flame sensors, and LoRa/Wi-Fi telemetry.',
    skills: 'ESP32 · Arduino UNO · I2S (INMP441) · UART (NEO-6M GPS) · C / C++ · Python · DC & Servo Control',
    steps: [
      { num: '01', title: 'Select the hardware', desc: 'Match microcontrollers, buses (I2S/UART), and sensors to power & latency budgets.' },
      { num: '02', title: 'Write lean firmware', desc: 'Implement low-overhead C/C++ drivers and signal acquisition pipelines.' },
      { num: '03', title: 'Stream & alert', desc: 'Transmit telemetry over LoRa/Wi-Fi or trigger immediate local actuation.' },
    ],
  },
  {
    id: '03',
    eyebrow: '03 / FULL-STACK & MENTORSHIP',
    title: 'Ship interfaces. Share clarity.',
    description:
      'Full-stack web and mobile delivery from my Junior Developer Internship at Skaizon Solutions, paired with mentoring 50+ students in Science, Maths, and CS.',
    skills: 'React.js · Next.js · MERN Stack · REST APIs · Flutter · Dart · HTML / CSS / JS · GitHub',
    steps: [
      { num: '01', title: 'Structure the data', desc: 'Design clean REST APIs and state flows that mirror real hardware or user needs.' },
      { num: '02', title: 'Build the interface', desc: 'Deliver responsive React, Next.js, or Flutter modules on schedule.' },
      { num: '03', title: 'Teach & document', desc: 'Break complex systems into clear mental models for students and teammates.' },
    ],
  },
]

export default function Capabilities() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = pillars[activeIndex]

  return (
    <section id="capabilities" className="bg-obsidian py-20 md:py-28 px-6 sm:px-10 lg:px-16 border-b border-white/[0.1]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/[0.1] mb-14">
          <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.16em] text-ash">
            <span className="w-2 h-2 bg-terra inline-block" />
            <span>03 / HOW I THINK &amp; WORK</span>
          </div>
          <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-dim">
            TECHNICAL CAPABILITIES
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-8">
            <div>
              <h2 className="font-serif text-4xl sm:text-5xl leading-[1.06] tracking-[-0.02em] text-bone font-normal">
                How I work.{' '}
                <span className="italic font-light block">From sensor to system.</span>
              </h2>
            </div>

            <div className="space-y-6 pt-2">
              {active.steps.map((step, idx) => (
                <div key={step.num} className="relative flex items-start gap-4">
                  <div className="flex flex-col items-center">
                    <span className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center text-[10px] font-mono text-terra">
                      {step.num}
                    </span>
                    {idx < active.steps.length - 1 && (
                      <span className="w-px h-10 bg-white/[0.1] mt-2" />
                    )}
                  </div>
                  <div className="pt-0.5">
                    <h4 className="text-[14px] font-body font-medium text-bone">
                      {step.title}
                    </h4>
                    <p className="text-[13px] text-dim mt-1 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-white/[0.1] border-t border-b border-white/[0.1]">
            {pillars.map((pillar, index) => {
              const isOpen = activeIndex === index
              return (
                <div key={pillar.id} className="py-7">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className="w-full text-left flex items-start justify-between gap-4 group"
                  >
                    <div>
                      <span className="block text-[10px] font-mono uppercase tracking-[0.16em] text-dim mb-2">
                        {pillar.eyebrow}
                      </span>
                      <h3
                        className={`font-serif text-3xl sm:text-4xl transition-colors ${
                          isOpen ? 'text-bone' : 'text-ash group-hover:text-bone'
                        }`}
                      >
                        {pillar.title}
                      </h3>
                    </div>
                    <span
                      className={`text-xl font-mono transition-transform ${
                        isOpen ? 'text-terra rotate-45' : 'text-dim group-hover:text-bone'
                      }`}
                    >
                      +
                    </span>
                  </button>

                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="mt-5 space-y-4"
                    >
                      <p className="text-[15px] text-ash leading-relaxed">
                        {pillar.description}
                      </p>
                      <div className="border-l-2 border-terra pl-4 py-1">
                        <p className="text-[13px] font-mono text-bone/90 leading-relaxed">
                          {pillar.skills}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
