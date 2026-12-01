import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Clock, CircleCheck, CircleDashed } from 'lucide-react'
import { DEMO, DEMOS } from '../content/demos'
import { AUDIENCES } from '../content/meta'
import { UC } from '../content/usecases'
import { DemoPlayer } from '../components/DemoPlayer'
import { Tag, TrackTag } from '../components/ui'
import { DemoTile } from './Home'
import { NotFound } from './NotFound'

export function DemoPage() {
  const { id } = useParams()
  const demo = id ? DEMO[id] : undefined
  if (!demo) return <NotFound />
  const others = DEMOS.filter((d) => d.id !== demo.id).slice(0, 3)
  return (
    <div className="mx-auto max-w-[1180px] px-5 pb-10 pt-6 md:px-8 md:pt-10">
      <Link to="/learn" className="pill text-[14.5px] text-ink-2 hover:text-volt">
        <ArrowRight size={16} aria-hidden="true" /> כל ההדגמות
      </Link>
      <header className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <TrackTag track={demo.track} />
            {demo.status === 'approved' ? (
              <Tag tone="ok">
                <CircleCheck size={13} aria-hidden="true" /> כלי במסלול המאושר בפרופיל
              </Tag>
            ) : (
              <Tag tone="warn">
                <CircleDashed size={13} aria-hidden="true" /> חלופה עתידית, ללמידה בלבד
              </Tag>
            )}
            <Tag>
              <Clock size={12} aria-hidden="true" /> <span className="num">{demo.minutes}</span> דקות
            </Tag>
          </div>
          <h1 className="display mt-3 text-[36px] md:text-[52px]">{demo.title}</h1>
          <p className="mt-2 text-lg text-ink-2">
            {demo.tool} · עבור {demo.audience.map((a) => AUDIENCES[a].short).join(' ו')}
          </p>
        </div>
      </header>
      <div className="card mt-6 p-5 md:p-8">
        <DemoPlayer key={demo.id} demo={demo} />
      </div>
      <section className="mt-10">
        <h2 className="text-[15px] font-semibold text-muted">כרטיסי השימוש של ההדגמה</h2>
        <ul className="mt-2 flex flex-wrap gap-2">
          {demo.useCases.map((u) => (
            <li key={u}>
              <Link to={`/catalog/${u}`} className="pill border border-line bg-white px-3 py-1.5 text-[14px] hover:border-ink">
                <span className="num text-muted">{u}</span> {UC[u].title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-10">
        <h2 className="display text-2xl">עוד הדגמות</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {others.map((d) => (
            <DemoTile key={d.id} id={d.id} />
          ))}
        </div>
      </section>
    </div>
  )
}
