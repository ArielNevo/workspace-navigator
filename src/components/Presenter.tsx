import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Pause, Play, RotateCcw, Sparkles, Volume2 } from 'lucide-react'

const MEDIA = `${import.meta.env.BASE_URL}media/avatar/`

/**
 * Transparent talking clip encoded as a vertical stack (colour on top, alpha matte below) in plain H.264,
 * composited onto a canvas so it works in every browser. Sound only after a click; captions always on.
 */
function useStackedAlpha(video: React.RefObject<HTMLVideoElement | null>, canvas: React.RefObject<HTMLCanvasElement | null>, active: boolean) {
  useEffect(() => {
    const v = video.current
    const c = canvas.current
    if (!v || !c || !active) return
    const ctx = c.getContext('2d', { willReadFrequently: true })
    const tmp = document.createElement('canvas')
    const tctx = tmp.getContext('2d', { willReadFrequently: true })
    if (!ctx || !tctx) return
    let raf = 0
    const draw = () => {
      const w = v.videoWidth
      const h = v.videoHeight / 2
      if (w && h) {
        if (c.width !== w || c.height !== h) {
          c.width = w
          c.height = h
          tmp.width = w
          tmp.height = h * 2
        }
        tctx.drawImage(v, 0, 0)
        const color = tctx.getImageData(0, 0, w, h)
        const mask = tctx.getImageData(0, h, w, h).data
        const px = color.data
        for (let i = 0, j = 3; i < mask.length; i += 4, j += 4) px[j] = mask[i]!
        ctx.putImageData(color, 0, 0)
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [video, canvas, active])
}

export function Presenter({
  clip,
  intro,
  transcript,
  done,
  size = 'lg',
  cta,
}: {
  clip: string
  intro: string
  transcript: string
  done?: ReactNode
  size?: 'lg' | 'sm'
  cta?: string
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [state, setState] = useState<'idle' | 'playing' | 'paused' | 'done'>('idle')
  const [cue, setCue] = useState('')
  const [progress, setProgress] = useState(0)
  const [noVideo, setNoVideo] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const track = v.textTracks[0]
    const onCue = () => {
      const c = track?.activeCues?.[0] as VTTCue | undefined
      if (c) setCue(c.text)
    }
    const onTime = () => setProgress(v.duration ? v.currentTime / v.duration : 0)
    const onEnd = () => {
      setState('done')
      setProgress(0)
    }
    const onErr = () => setNoVideo(true)
    if (track) {
      track.mode = 'hidden'
      track.addEventListener('cuechange', onCue)
    }
    v.addEventListener('timeupdate', onTime)
    v.addEventListener('ended', onEnd)
    v.addEventListener('error', onErr, true)
    return () => {
      track?.removeEventListener('cuechange', onCue)
      v.removeEventListener('timeupdate', onTime)
      v.removeEventListener('ended', onEnd)
      v.removeEventListener('error', onErr, true)
    }
  }, [])

  useStackedAlpha(ref, canvasRef, state === 'playing' || state === 'paused')

  const play = () => {
    const v = ref.current
    if (!v || noVideo) return
    if (state !== 'paused') v.currentTime = 0
    v.muted = false
    v.play()
      .then(() => setState('playing'))
      .catch(() => setNoVideo(true))
  }
  const pause = () => {
    ref.current?.pause()
    setState('paused')
  }

  const big = size === 'lg'
  const bubble = state === 'idle' ? intro : state === 'done' ? transcript : cue || '…'
  const showCanvas = state === 'playing' || state === 'paused'

  return (
    <div className={`flex items-end gap-3 ${big ? 'md:gap-5' : ''}`}>
      <div className={`relative shrink-0 ${big ? 'w-[132px] md:w-[188px]' : 'w-[104px]'}`} aria-hidden="true">
        <div className="absolute inset-x-3 bottom-0 h-1/2 rounded-t-full bg-gradient-to-t from-sky/70 to-transparent" />
        <img src={`${MEDIA}poster.png`} alt="" className={`relative w-full ${showCanvas ? 'invisible' : 'breathe'}`} onError={() => setNoVideo(true)} />
        <canvas ref={canvasRef} className={`absolute inset-0 h-full w-full ${showCanvas ? '' : 'hidden'}`} />
        <video ref={ref} playsInline preload="none" className="visually-hidden" tabIndex={-1}>
          <source src={`${MEDIA}${clip}-stacked.mp4`} type="video/mp4" />
          <track kind="captions" srcLang="he" label="עברית" src={`${MEDIA}${clip}.he.vtt`} default />
        </video>
      </div>
      <div className="min-w-0 flex-1 pb-2">
        <div className="relative rounded-3xl rounded-br-md border border-line bg-white p-4 shadow-[0_12px_30px_-22px_rgba(20,22,26,.5)] md:p-5" aria-live="polite">
          <div className="mb-2 flex flex-wrap items-center gap-2 text-[12.5px] text-muted">
            <span className="font-semibold text-ink">אריאל נבו</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-paper-2 px-2 py-0.5">
              <Sparkles size={12} aria-hidden="true" /> אווטאר וקול שנוצרו בבינה מלאכותית
            </span>
          </div>
          <p className={`${big ? 'text-[17px] md:text-lg' : 'text-[15px]'} min-h-[3em] leading-relaxed text-ink`}>{bubble}</p>
          {showCanvas && (
            <div className="mt-3 h-1 overflow-hidden rounded-full bg-paper-3" aria-hidden="true">
              <div className="h-full bg-volt transition-[width] duration-200" style={{ width: `${progress * 100}%` }} />
            </div>
          )}
          <div className="mt-3 flex flex-wrap gap-2">
            {!noVideo && state === 'idle' && (
              <button type="button" onClick={play} className="pill bg-ink px-4 py-2 text-sm text-paper hover:bg-volt">
                <Volume2 size={16} aria-hidden="true" /> {cta ?? 'הקשיבו לאריאל'}
              </button>
            )}
            {state === 'playing' && (
              <button type="button" onClick={pause} className="pill bg-paper-2 px-4 py-2 text-sm hover:bg-paper-3">
                <Pause size={16} aria-hidden="true" /> השהיה
              </button>
            )}
            {state === 'paused' && (
              <button type="button" onClick={play} className="pill bg-ink px-4 py-2 text-sm text-paper hover:bg-volt">
                <Play size={16} aria-hidden="true" /> המשך
              </button>
            )}
            {state === 'done' && (
              <>
                {done}
                <button type="button" onClick={play} className="pill bg-paper-2 px-3 py-2 text-sm hover:bg-paper-3" aria-label="השמעה חוזרת">
                  <RotateCcw size={15} aria-hidden="true" /> שוב
                </button>
              </>
            )}
            {state === 'idle' && done}
          </div>
        </div>
      </div>
    </div>
  )
}
