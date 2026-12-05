'use client'

import { useState, useEffect } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'About', href: 'about' },
  { label: 'Work', href: 'work' },
  { label: 'Capabilities', href: 'capabilities' },
  { label: 'Journey', href: 'journey' },
]

function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('about')
  const [mobileOpen, setMobileOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })

  useEffect(() => {
    const sections = navLinks.map((l) => document.getElementById(l.href)).filter(Boolean) as HTMLElement[]
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <motion.div
        style={{ scaleX, transformOrigin: '0%' }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-terra z-[60]"
      />

      <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 flex justify-center pointer-events-none">
        <div className="pointer-events-auto w-full max-w-3xl rounded-full bg-[#0f0f0f]/85 backdrop-blur-md border border-white/10 px-5 py-2.5 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => scrollToId('top')}
            className="font-serif text-lg sm:text-xl text-bone tracking-tight hover:text-white transition-colors"
          >
            Prathamesh Tikone
          </button>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href
              return (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => scrollToId(link.href)}
                  className={`relative text-[12px] font-body transition-colors ${
                    isActive ? 'text-bone' : 'text-ash hover:text-bone'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-terra" />
                  )}
                </button>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToId('contact')}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] hover:border-terra/60 hover:bg-white/[0.08] px-4 py-1.5 text-[12px] font-body text-bone transition-colors"
            >
              Let&apos;s talk <span className="text-terra">↗</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-bone"
            >
              {mobileOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-obsidian/95 backdrop-blur-lg flex flex-col justify-center px-8 md:hidden">
          <nav className="space-y-6">
            {navLinks.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  scrollToId(link.href)
                }}
                className="block font-serif text-4xl text-bone hover:text-terra transition-colors"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                scrollToId('contact')
              }}
              className="block font-serif text-4xl italic text-terra"
            >
              Let&apos;s talk ↗
            </button>
          </nav>
        </div>
      )}
    </>
  )
}
