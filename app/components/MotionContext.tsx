'use client'

import { createContext, useContext, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { Pause, Play } from 'lucide-react'

const MotionStateContext = createContext({
  motionEnabled: true,
  toggleMotion: () => {},
})

export function useMotionPreference() {
  return useContext(MotionStateContext)
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [motionEnabled, setMotionEnabled] = useState(true)

  const toggleMotion = () => setMotionEnabled((prev) => !prev)

  return (
    <MotionStateContext.Provider value={{ motionEnabled, toggleMotion }}>
      <MotionConfig reducedMotion={motionEnabled ? 'user' : 'always'}>
        {children}
        <button
          type="button"
          onClick={toggleMotion}
          aria-label={motionEnabled ? 'Turn motion off' : 'Turn motion on'}
          className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-50 inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-3 sm:py-2 bg-[#0a0a0a]/90 backdrop-blur-md border border-white/15 text-[9px] sm:text-[10px] font-mono tracking-[0.14em] uppercase text-ash hover:text-bone hover:border-terra/60 transition-colors"
        >
          {motionEnabled ? (
            <>
              <Pause className="w-3 h-3 text-terra" />
              MOTION ON
            </>
          ) : (
            <>
              <Play className="w-3 h-3 text-ash" />
              MOTION OFF
            </>
          )}
        </button>
      </MotionConfig>
    </MotionStateContext.Provider>
  )
}
