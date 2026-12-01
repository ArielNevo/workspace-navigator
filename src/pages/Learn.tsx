import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Captions, FileText, Play, CircleCheck } from 'lucide-react'
import { PageHead, Section, Tag } from '../components/ui'
import { DEMOS } from '../content/demos'
import { UC } from '../content/usecases'
import { VIDEOS, videoPoster, videoSrc, videoVtt, type Video } from '../content/media'
import { markVideo, useStore } from '../lib/store'
import { DemoTile } from './Home'

const BASE = import.meta.env.BASE_URL

export function Learn() {
  const [params] = useSearchParams()
  const [current, setCurrent] = useState<string>(params.get('v') ?? VIDEOS[0].id)
  const done = useStore((s) => s.demosDone.length)
  useEffect(() => {
    const v = params.get('v')
    if (v) setCurrent(v)
  }, [params])
  return (
    <>
      <PageHead
        title="הדגמות וסרטונים"
        lead="שמונה הדגמות מודרכות על חומר סינתטי, וארבעה סרטונים קצרים. בכל הדגמה יש תוצר מוכן מראש ובו טעות או מגבלה, כמו בעבודה האמיתית."
        art={
          <div className="hidden w-[300px] shrink-0 overflow-hidden rounded-[28px] border border-line md:block">
            <img src={`${BASE}media/map.webp`} alt="" className="h-[220px] w-full object-cover object-top" />
            <div className="bg-white px-4 py-3 text-[14px]">
              הושלמו <span className="num font-semibold">{done}</span> מתוך <span className="num">8</span> הדגמות ·{' '}
              <Link to="/journey" className="font-semibold text-volt underline-offset-4 hover:underline">
                למפה שלי
              </Link>
            </div>
          </div>
        }
      />
      <Section title="הדגמות מודרכות" lead="שלושה עד חמישה צעדים: המשימה, בחירת דרך, התוצר, מציאת הטעות, וצעד המשך. אפשר לחזור, לאפס ולדלג.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DEMOS.map((d, i) => (
            <motion.div key={d.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className="flex">
              <DemoTile id={d.id} />
            </motion.div>
          ))}
        </div>
      </Section>
      <Section id="videos" title="סרטוני הדרכה" lead="כל סרטון עד דקה. כתוביות בעברית ותמליל מלא. הקריינות בקול של אריאל נבו, משובט מקומית בבינה מלאכותית.">
        <VideoLibrary current={current} onPick={setCurrent} />
      </Section>
    </>
  )
}

function VideoLibrary({ current, onPick }: { current: string; onPick: (id: string) => void }) {
  const v = VIDEOS.find((x) => x.id === current) ?? VIDEOS[0]
  const watched = useStore((s) => s.videosWatched)
  return (
    <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
      <VideoPlayer key={v.id} v={v} />
      <ul className="grid content-start gap-3" aria-label="רשימת סרטונים">
        {VIDEOS.map((x) => (
          <li key={x.id}>
            <button type="button" onClick={() => onPick(x.id)} aria-current={x.id === v.id} className={`lift flex w-full items-center gap-3 rounded-[20px] border p-2.5 text-right ${x.id === v.id ? 'border-ink bg-white ring-2 ring-ink' : 'border-line bg-white'}`}>
              <span className="relative block w-[128px] shrink-0 overflow-hidden rounded-[14px] bg-navy">
                <img src={videoPoster(x.id)} alt="" className="aspect-video w-full object-cover" loading="lazy" onError={(e) => (e.currentTarget.style.visibility = 'hidden')} />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-paper/90 text-ink">
                    <Play size={14} aria-hidden="true" />
                  </span>
                </span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15.5px] font-bold leading-snug">{x.title}</span>
                <span className="mt-1 flex flex-wrap items-center gap-1.5 text-[12.5px] text-muted">
                  <span className="num">{x.seconds}</span> שניות · {x.audience}
                  {watched.includes(x.id) && (
                    <span className="inline-flex items-center gap-0.5 text-ok">
                      <CircleCheck size={12} aria-hidden="true" /> נצפה
                    </span>
                  )}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function VideoPlayer({ v }: { v: Video }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [showT, setShowT] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onTime = () => {
      if (el.duration && el.currentTime / el.duration > 0.85) markVideo(v.id)
    }
    el.addEventListener('timeupdate', onTime)
    return () => el.removeEventListener('timeupdate', onTime)
  }, [v.id])
  return (
    <div>
      <div className="overflow-hidden rounded-[26px] border border-line bg-navy">
        <video ref={ref} controls playsInline preload="none" poster={videoPoster(v.id)} className="aspect-video w-full" aria-label={v.title}>
          <source src={videoSrc(v.id)} type="video/mp4" />
          <track kind="captions" srcLang="he" label="עברית" src={videoVtt(v.id)} default />
        </video>
      </div>
      <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="display text-2xl md:text-[30px]">{v.title}</h3>
          <p className="mt-1 text-ink-2">{v.subtitle}</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <Tag>
            <Captions size={13} aria-hidden="true" /> כתוביות
          </Tag>
          <Tag>קול משובט בבינה מלאכותית</Tag>
        </div>
      </div>
      <button type="button" onClick={() => setShowT((s) => !s)} aria-expanded={showT} className="pill mt-3 border border-line bg-white px-4 py-2 text-[14px] hover:border-ink">
        <FileText size={15} aria-hidden="true" /> {showT ? 'הסתרת התמליל' : 'תמליל מלא'}
      </button>
      {showT && (
        <ol className="mt-3 space-y-1.5 rounded-2xl bg-paper-2 p-4 text-[15.5px] leading-relaxed">
          {v.transcript.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ol>
      )}
      <div className="mt-4 flex flex-wrap gap-2 text-[13.5px]">
        <span className="text-muted">שימושים קשורים:</span>
        {v.related.map((u) => (
          <Link key={u} to={`/catalog/${u}`} className="underline decoration-line underline-offset-4 hover:text-volt">
            {UC[u].title}
          </Link>
        ))}
      </div>
    </div>
  )
}
