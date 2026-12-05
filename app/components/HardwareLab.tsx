'use client'

import { useEffect, useRef, useState } from 'react'
import { Flame, Activity, Radio, RotateCcw, Zap } from 'lucide-react'

type LabTab = 'fire' | 'sentinel' | 'scream'

function FireRobotSim() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [robotState, setRobotState] = useState<'SCANNING' | 'APPROACHING' | 'EXTINGUISHING' | 'SUPPRESSED'>('APPROACHING')
  const [telemetry, setTelemetry] = useState({ ir: '84%', pwm: '185', servo: '90°' })
  const simRef = useRef({
    rx: 90,
    ry: 150,
    angle: 0,
    fx: 380,
    fy: 110,
    fireActive: true,
    fireHealth: 100,
    sprayTick: 0,
  })

  const spawnFire = (x?: number, y?: number) => {
    const s = simRef.current
    s.fx = x ?? 180 + Math.random() * 260
    s.fy = y ?? 45 + Math.random() * 170
    s.fireActive = true
    s.fireHealth = 100
    setRobotState('APPROACHING')
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let frameId = 0
    let tick = 0

    const W = 520
    const H = 260
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = W * dpr
    canvas.height = H * dpr
    ctx.scale(dpr, dpr)

    const loop = () => {
      tick++
      const s = simRef.current

      ctx.fillStyle = '#050505'
      ctx.fillRect(0, 0, W, H)

      ctx.strokeStyle = 'rgba(255,255,255,0.04)'
      ctx.lineWidth = 1
      for (let x = 0; x < W; x += 26) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, H)
        ctx.stroke()
      }
      for (let y = 0; y < H; y += 26) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(W, y)
        ctx.stroke()
      }

      if (s.fireActive) {
        const dx = s.fx - s.rx
        const dy = s.fy - s.ry
        const dist = Math.hypot(dx, dy)
        const targetAngle = Math.atan2(dy, dx)

        let diff = targetAngle - s.angle
        while (diff > Math.PI) diff -= Math.PI * 2
        while (diff < -Math.PI) diff += Math.PI * 2
        s.angle += diff * 0.08

        if (dist > 68) {
          s.rx += Math.cos(s.angle) * 1.65
          s.ry += Math.sin(s.angle) * 1.65
          if (tick % 8 === 0) {
            setRobotState('APPROACHING')
            setTelemetry({
              ir: `${Math.min(99, Math.round(40 + (1 - dist / 500) * 60))}%`,
              pwm: '210',
              servo: '90°',
            })
          }
        } else {
          s.sprayTick++
          s.fireHealth = Math.max(0, s.fireHealth - 0.65)
          const sweep = Math.sin(s.sprayTick * 0.22) * 0.25

          ctx.beginPath()
          ctx.moveTo(s.rx + Math.cos(s.angle) * 18, s.ry + Math.sin(s.angle) * 18)
          ctx.lineTo(
            s.fx + Math.cos(s.angle + sweep + Math.PI / 2) * 10,
            s.fy + Math.sin(s.angle + sweep + Math.PI / 2) * 10
          )
          ctx.strokeStyle = 'rgba(125, 211, 252, 0.75)'
          ctx.lineWidth = 2.5
          ctx.stroke()

          if (tick % 6 === 0) {
            setRobotState('EXTINGUISHING')
            setTelemetry({
              ir: '98%',
              pwm: '0 (HOLD)',
              servo: `${Math.round(90 + sweep * 60)}°`,
            })
          }

          if (s.fireHealth <= 0) {
            s.fireActive = false
            setRobotState('SUPPRESSED')
            setTelemetry({ ir: '02%', pwm: '0', servo: '90°' })
          }
        }

        const flicker = Math.sin(tick * 0.3) * 3
        const radius = (8 + (s.fireHealth / 100) * 12) + flicker * 0.4
        const grad = ctx.createRadialGradient(s.fx, s.fy, 2, s.fx, s.fy, radius * 2.2)
        grad.addColorStop(0, 'rgba(255, 210, 120, 0.95)')
        grad.addColorStop(0.45, 'rgba(224, 122, 61, 0.85)')
        grad.addColorStop(1, 'rgba(224, 122, 61, 0)')
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(s.fx, s.fy, radius * 2.2, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = '#F3EFE7'
        ctx.font = '10px monospace'
        ctx.fillText(`FLAME ${Math.round(s.fireHealth)}%`, s.fx - 24, s.fy - radius - 8)
      } else {
        s.angle += 0.015
        if (tick % 12 === 0) {
          setRobotState('SUPPRESSED')
        }
      }

      ctx.save()
      ctx.translate(s.rx, s.ry)
      ctx.rotate(s.angle)

      ctx.beginPath()
      ctx.moveTo(14, 0)
      ctx.lineTo(75, -24)
      ctx.lineTo(75, 24)
      ctx.closePath()
      ctx.fillStyle = s.fireActive ? 'rgba(224, 122, 61, 0.09)' : 'rgba(255,255,255,0.03)'
      ctx.fill()

      ctx.fillStyle = '#18181B'
      ctx.strokeStyle = '#F3EFE7'
      ctx.lineWidth = 1.5
      ctx.fillRect(-16, -13, 32, 26)
      ctx.strokeRect(-16, -13, 32, 26)

      ctx.fillStyle = '#E07A3D'
      ctx.fillRect(10, -4, 8, 8)

      ctx.fillStyle = '#71717A'
      ctx.fillRect(-12, -16, 10, 3)
      ctx.fillRect(2, -16, 10, 3)
      ctx.fillRect(-12, 13, 10, 3)
      ctx.fillRect(2, 13, 10, 3)

      ctx.restore()

      frameId = requestAnimationFrame(loop)
    }

    loop()
    return () => cancelAnimationFrame(frameId)
  }, [])

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 520
    const y = ((e.clientY - rect.top) / rect.height) * 260
    spawnFire(x, y)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-8">
        <div className="border border-white/[0.12] bg-[#050505] relative">
          <canvas
            ref={canvasRef}
            onClick={handleCanvasClick}
            className="w-full h-[200px] sm:h-[260px] block cursor-crosshair"
          />
          <div className="px-3 py-2 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-ash">
            <span>CLICK ANYWHERE IN ARENA TO PLACE FLAME</span>
            <button
              type="button"
              onClick={() => spawnFire()}
              className="inline-flex items-center gap-1.5 text-terra hover:text-bone transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              SPAWN NEW FLAME
            </button>
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-dim">
            ARDUINO UNO // LIVE STATE
          </span>
          <p className="font-mono text-lg text-terra mt-1">{robotState}</p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="border border-white/[0.1] bg-obsidian p-3">
            <span className="block text-[9px] font-mono text-dim">IR FLAME</span>
            <span className="font-mono text-sm text-bone">{telemetry.ir}</span>
          </div>
          <div className="border border-white/[0.1] bg-obsidian p-3">
            <span className="block text-[9px] font-mono text-dim">DC PWM</span>
            <span className="font-mono text-sm text-bone">{telemetry.pwm}</span>
          </div>
          <div className="border border-white/[0.1] bg-obsidian p-3">
            <span className="block text-[9px] font-mono text-dim">SERVO</span>
            <span className="font-mono text-sm text-bone">{telemetry.servo}</span>
          </div>
        </div>

        <p className="text-[13px] text-ash leading-relaxed">
          Simulates IR flame detection, differential-drive DC motor steering, and servo-aimed water suppression from the 1st-Prize winning robot.
        </p>
      </div>
    </div>
  )
}

function SentinelXSim() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [wear, setWear] = useState(24)

  const healthIndex = Math.max(5, Math.round(100 - wear * 0.92))
  const tempC = (34 + wear * 0.42).toFixed(1)
  const status =
    healthIndex >= 70
      ? { label: 'NOMINAL', color: 'text-bone' }
      : healthIndex >= 40
      ? { label: 'DEGRADING — MONITOR', color: 'text-terra' }
      : { label: 'CRITICAL — LORA ALERT SENT', color: 'text-terra' }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let frameId = 0
    let phase = 0
    const W = 520
    const H = 220
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = W * dpr
    canvas.height = H * dpr
    ctx.scale(dpr, dpr)

    const loop = () => {
      phase += 0.14
      ctx.fillStyle = '#050505'
      ctx.fillRect(0, 0, W, H)

      ctx.strokeStyle = 'rgba(255,255,255,0.05)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(0, H / 2)
      ctx.lineTo(W, H / 2)
      ctx.stroke()

      const amp = 8 + (wear / 100) * 58
      const freq = 0.04 + (wear / 100) * 0.09

      ctx.beginPath()
      for (let x = 0; x < W; x++) {
        const spike = wear > 55 && Math.sin(x * 0.18 + phase * 1.7) > 0.86 ? (wear - 40) * 0.65 : 0
        const y =
          H / 2 +
          Math.sin(x * freq + phase) * amp * 0.6 +
          Math.cos(x * freq * 2.3 - phase * 1.4) * amp * 0.35 +
          (Math.random() - 0.5) * (wear * 0.28) +
          spike
        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.strokeStyle = wear > 60 ? '#E07A3D' : '#F3EFE7'
      ctx.lineWidth = 1.6
      ctx.stroke()

      frameId = requestAnimationFrame(loop)
    }

    loop()
    return () => cancelAnimationFrame(frameId)
  }, [wear])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-8">
        <div className="border border-white/[0.12] bg-[#050505]">
          <canvas ref={canvasRef} className="w-full h-[180px] sm:h-[210px] block" />
          <div className="px-4 py-3 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <label htmlFor="wear-slider" className="text-[10px] font-mono uppercase tracking-[0.14em] text-ash">
              BELT JOINT WEAR: <span className="text-bone">{wear}%</span>
            </label>
            <input
              id="wear-slider"
              type="range"
              min={0}
              max={100}
              value={wear}
              onChange={(e) => setWear(Number(e.target.value))}
              className="w-full sm:w-64 accent-[#E07A3D]"
            />
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-dim">
            ESP32 TELEMETRY // IP65 NODE
          </span>
          <p className={`font-mono text-sm mt-1 ${status.color}`}>{status.label}</p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="border border-white/[0.1] bg-obsidian p-3">
            <span className="block text-[9px] font-mono text-dim">HEALTH INDEX</span>
            <span className="font-serif text-3xl text-bone">{healthIndex}</span>
            <span className="text-[10px] font-mono text-dim">/100</span>
          </div>
          <div className="border border-white/[0.1] bg-obsidian p-3">
            <span className="block text-[9px] font-mono text-dim">IR TEMP</span>
            <span className="font-serif text-3xl text-terra">{tempC}</span>
            <span className="text-[10px] font-mono text-dim">&deg;C</span>
          </div>
        </div>

        <p className="text-[13px] text-ash leading-relaxed">
          Drag the wear slider to simulate accelerometer vibration, piezo impact spikes, and IR thermal rise on an iron-ore mining conveyor joint.
        </p>
      </div>
    </div>
  )
}

function ScreamNetSim() {
  const [distress, setDistress] = useState(false)
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (!distress) {
      setStep(0)
      return
    }
    setStep(1)
    const t1 = setTimeout(() => setStep(2), 450)
    const t2 = setTimeout(() => setStep(3), 900)
    const t3 = setTimeout(() => setStep(4), 1350)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [distress])

  const stages = [
    { id: 1, label: 'INMP441 MEMS Mic (I2S)', detail: 'Digital PCM audio stream active' },
    { id: 2, label: 'ESP32 Distress Trigger', detail: 'Acoustic distress threshold exceeded' },
    { id: 3, label: 'NEO-6M GPS (UART)', detail: 'Fix locked: 19.2183° N, 72.9781° E' },
    { id: 4, label: 'Emergency Alert Payload', detail: 'SOS packet queued for transmission (v2 wearable)' },
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-8 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {stages.map((st) => {
            const active = step >= st.id
            return (
              <div
                key={st.id}
                className={`border p-4 transition-colors ${
                  active
                    ? 'border-terra bg-terra/[0.08]'
                    : 'border-white/[0.08] bg-obsidian'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.14em] mb-1.5">
                  <span className={active ? 'text-terra' : 'text-dim'}>STAGE 0{st.id}</span>
                  <span className={active ? 'text-bone' : 'text-dim'}>
                    {active ? 'ACTIVE' : 'STANDBY'}
                  </span>
                </div>
                <p className="text-[14px] font-body font-medium text-bone">{st.label}</p>
                <p className="text-[12px] font-mono text-ash mt-1">{st.detail}</p>
              </div>
            )
          })}
        </div>
      </div>

      <div className="lg:col-span-4 space-y-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-dim">
            ESP32 // I2S + UART PIPELINE
          </span>
          <p className="font-mono text-base text-bone mt-1">
            {distress ? 'DISTRESS PIPELINE TRIGGERED' : 'LISTENING (AMBIENT)'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setDistress((prev) => !prev)}
          className={`w-full py-3 px-4 font-mono text-[12px] uppercase tracking-[0.14em] border transition-colors flex items-center justify-center gap-2 ${
            distress
              ? 'bg-obsidian text-bone border-white/25 hover:border-terra'
              : 'bg-terra text-obsidian border-terra font-semibold hover:bg-bone'
          }`}
        >
          <Zap className="w-4 h-4" />
          {distress ? 'Reset to Ambient' : 'Simulate Distress Event'}
        </button>

        <p className="text-[13px] text-ash leading-relaxed">
          Demonstrates the hardware pipeline connecting the I2S INMP441 microphone and UART NEO-6M GPS module on the ESP32 wearable prototype.
        </p>
      </div>
    </div>
  )
}

export default function HardwareLab() {
  const [tab, setTab] = useState<LabTab>('fire')

  return (
    <div className="border border-white/[0.12] bg-surface p-5 sm:p-8 mb-16">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-6 border-b border-white/[0.1]">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.18em] text-terra">
            <span className="w-2 h-2 rounded-full bg-terra" />
            <span>INTERACTIVE HARDWARE LAB</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl text-bone mt-1">
            Test the systems live in your browser.
          </h3>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Hardware simulations">
          {[
            { id: 'fire' as const, label: '01 Fire Ends Here', icon: Flame },
            { id: 'sentinel' as const, label: '02 SentinelX', icon: Activity },
            { id: 'scream' as const, label: '03 ScreamNet', icon: Radio },
          ].map((item) => {
            const active = tab === item.id
            const Icon = item.icon
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-[11px] font-mono uppercase tracking-wider border transition-colors ${
                  active
                    ? 'bg-tabactive text-obsidian border-tabactive font-semibold'
                    : 'bg-obsidian text-ash border-white/[0.1] hover:text-bone'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            )
          })}
        </div>
      </div>

      {tab === 'fire' && <FireRobotSim />}
      {tab === 'sentinel' && <SentinelXSim />}
      {tab === 'scream' && <ScreamNetSim />}
    </div>
  )
}
