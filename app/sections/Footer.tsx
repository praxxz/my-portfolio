'use client'

import { ArrowUp } from 'lucide-react'

function scrollToTop() {
  const el = document.getElementById('top')
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Footer() {
  return (
    <footer className="bg-obsidian py-12 px-6 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-10 border-b border-white/[0.1]">
          <button
            type="button"
            onClick={scrollToTop}
            className="font-serif text-3xl text-bone hover:opacity-90 transition-opacity"
          >
            Prathamesh Tikone<span className="text-terra">.</span>
          </button>

          <div className="flex flex-wrap items-center gap-6 text-[13px] font-body text-ash">
            <a
              href="https://linkedin.com/in/prathamesh-tikone"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-bone transition-colors"
            >
              LinkedIn &#8599;
            </a>
            <a
              href="https://github.com/praxxz"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-bone transition-colors"
            >
              GitHub &#8599;
            </a>
            <a
              href="https://drive.google.com/file/d/1VQJ1DT0yz7UszkFN-cAU2X5sw_K3eFlJ/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-bone transition-colors"
            >
              Resume &#8599;
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-ash hover:text-bone hover:border-terra transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[10px] font-mono uppercase tracking-[0.16em] text-dim">
          <span>&copy; 2026 PRATHAMESH TIKONE</span>
          <span>AUTOMATION &middot; EMBEDDED &middot; ROBOTICS</span>
          <span>THANE, MAHARASHTRA, INDIA</span>
        </div>
      </div>
    </footer>
  )
}
