import { useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'

interface SoundToggleProps {
  chapterId?: number
}

export function SoundToggle({ chapterId }: SoundToggleProps) {
  const [enabled, setEnabled] = useState(false)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const windGainRef = useRef<GainNode | null>(null)

  const toggle = () => {
    setEnabled((prev) => {
      const next = !prev
      if (next) {
        try {
          if (!audioCtxRef.current) {
            const Ctx =
              window.AudioContext ||
              (window as unknown as { webkitAudioContext: typeof AudioContext })
                .webkitAudioContext
            const ctx = new Ctx()
            const bufferSize = ctx.sampleRate * 2
            const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
            const data = buffer.getChannelData(0)
            let lastOut = 0
            for (let i = 0; i < bufferSize; i++) {
              const white = Math.random() * 2 - 1
              data[i] = (lastOut + 0.02 * white) / 1.02
              lastOut = data[i]
              data[i] *= 1.8
            }

            const noise = ctx.createBufferSource()
            noise.buffer = buffer
            noise.loop = true

            const filter = ctx.createBiquadFilter()
            filter.type = 'lowpass'
            filter.frequency.value = 340

            const gain = ctx.createGain()
            gain.gain.value = 0.0001

            noise.connect(filter)
            filter.connect(gain)
            gain.connect(ctx.destination)
            noise.start()

            audioCtxRef.current = ctx
            windGainRef.current = gain
          }

          const ctx = audioCtxRef.current
          if (ctx.state === 'suspended') void ctx.resume()
          if (windGainRef.current) {
            windGainRef.current.gain.setTargetAtTime(0.05, ctx.currentTime, 0.35)
          }
        } catch {
          return false
        }
      } else if (audioCtxRef.current && windGainRef.current) {
        windGainRef.current.gain.setTargetAtTime(
          0.0001,
          audioCtxRef.current.currentTime,
          0.25,
        )
      }
      return next
    })
  }

  useEffect(() => {
    if (!enabled || !chapterId || !audioCtxRef.current) return
    const ctx = audioCtxRef.current
    try {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(196, ctx.currentTime)
      osc.frequency.exponentialRampToValueAtTime(146.8, ctx.currentTime + 0.9)

      gain.gain.setValueAtTime(0.0001, ctx.currentTime)
      gain.gain.linearRampToValueAtTime(0.035, ctx.currentTime + 0.04)
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.1)

      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start()
      osc.stop(ctx.currentTime + 1.15)
    } catch {
      return
    }
  }, [chapterId, enabled])

  useEffect(() => {
    return () => {
      void audioCtxRef.current?.close()
    }
  }, [])

  return (
    <button
      type="button"
      className={`sound-toggle ${enabled ? 'is-on' : ''}`}
      onClick={toggle}
      aria-label={enabled ? 'Mute ambient sound' : 'Enable ambient sound'}
      aria-pressed={enabled}
    >
      {enabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
      <span>{enabled ? 'Sound On' : 'Sound Off'}</span>
    </button>
  )
}
