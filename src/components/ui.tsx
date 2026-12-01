import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  BookOpenText,
  PenLine,
  Users,
  FolderKanban,
  BarChart3,
  Workflow,
  Check,
  CircleHelp,
  CircleDashed,
  ShieldCheck,
  Languages,
  Package,
  KeyRound,
  Building2,
  type LucideIcon,
} from 'lucide-react'
import type { Domain, UseCase } from '../content/types'
import { DOMAINS, HEBREW_LABEL, POLICY_LABEL, STAGE_LABEL, TRACKS } from '../content/meta'
import { CAP } from '../content/capabilities'
import { readiness } from '../lib/engine'

export const DOMAIN_ICON: Record<Domain, LucideIcon> = {
  understand: BookOpenText,
  write: PenLine,
  meet: Users,
  share: FolderKanban,
  data: BarChart3,
  automate: Workflow,
}

type BtnProps = {
  children: ReactNode
  variant?: 'dark' | 'light' | 'ghost' | 'volt' | 'soft'
  size?: 'sm' | 'md' | 'lg'
  to?: string
  onClick?: () => void
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
  ariaLabel?: string
}
export function Btn({ children, variant = 'dark', size = 'md', to, onClick, className = '', type = 'button', disabled, ariaLabel }: BtnProps) {
  const v = {
    dark: 'bg-ink text-paper hover:bg-volt',
    light: 'bg-white text-ink border border-line hover:border-ink',
    ghost: 'text-ink-2 hover:bg-paper-2',
    volt: 'bg-volt text-white hover:bg-ink',
    soft: 'bg-paper-2 text-ink hover:bg-paper-3',
  }[variant]
  const s = { sm: 'px-3.5 py-1.5 text-sm', md: 'px-5 py-2.5 text-[15px]', lg: 'px-7 py-4 text-lg' }[size]
  const cls = `pill ${v} ${s} ${disabled ? 'opacity-40 pointer-events-none' : ''} ${className}`
  if (to)
    return (
      <Link to={to} className={cls} aria-label={ariaLabel}>
        {children}
      </Link>
    )
  return (
    <button type={type} onClick={onClick} className={cls} disabled={disabled} aria-label={ariaLabel}>
      {children}
    </button>
  )
}

export function Tag({ children, tone = 'plain', className = '' }: { children: ReactNode; tone?: 'plain' | 'ok' | 'warn' | 'bad' | 'volt' | 'copper' | 'teal' | 'dark'; className?: string }) {
  const t = {
    plain: 'bg-paper-2 text-ink-2',
    ok: 'bg-ok-soft text-ok',
    warn: 'bg-warn-soft text-warn',
    bad: 'bg-bad-soft text-bad',
    volt: 'bg-volt-soft text-volt',
    copper: 'bg-[#f6e6d8] text-copper-ink',
    teal: 'bg-[#d8efec] text-teal',
    dark: 'bg-ink text-paper',
  }[tone]
  return <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[12.5px] font-semibold ${t} ${className}`}>{children}</span>
}

export function TrackTag({ track }: { track: keyof typeof TRACKS }) {
  const tone = track === 'add' ? 'volt' : track === 'combine' ? 'teal' : 'copper'
  return <Tag tone={tone}>{TRACKS[track].short}</Tag>
}

export function DomainBadge({ domain, size = 44 }: { domain: Domain; size?: number }) {
  const Icon = DOMAIN_ICON[domain]
  const d = DOMAINS[domain]
  return (
    <span className="inline-grid shrink-0 place-items-center rounded-2xl" style={{ width: size, height: size, background: d.color, color: d.ink }} aria-hidden="true">
      <Icon size={size * 0.48} strokeWidth={1.9} />
    </span>
  )
}

/**
 * Five separate status tags: product, licence, organisational enablement, permission, language (spec §8).
 * Words carry the meaning; colour only supports it.
 */
export function StatusRow({ u, compact = false }: { u: UseCase; compact?: boolean }) {
  const r = readiness(u)
  const caps = u.capabilities.map((id) => CAP[id]).filter(Boolean)
  const stage = caps.every((c) => c.stage === 'ga') ? 'ga' : caps.find((c) => c.stage !== 'ga')!.stage
  const heb = caps.map((c) => c.hebrew)
  const hebState = heb.includes('not-listed') ? 'not-listed' : heb.includes('not-verified') ? 'not-verified' : heb.includes('unknown') ? 'unknown' : heb.includes('partial') ? 'partial' : 'documented'
  const items: { icon: LucideIcon; label: string; value: string; tone: 'ok' | 'warn' | 'plain' | 'bad' }[] = [
    { icon: Package, label: 'מוצר', value: STAGE_LABEL[stage], tone: stage === 'ga' ? 'ok' : 'warn' },
    { icon: KeyRound, label: 'רישוי', value: r.license === 'yes' ? 'כלול במהדורה' : r.license === 'no' ? 'רישוי נפרד' : 'נדרש לברר', tone: r.license === 'yes' ? 'ok' : 'warn' },
    { icon: Building2, label: 'הפעלה בארגון', value: 'לא נבדק', tone: 'plain' },
    { icon: ShieldCheck, label: 'היתר שימוש', value: POLICY_LABEL[r.policy], tone: r.policy === 'approved' ? 'ok' : r.policy === 'unknown' ? 'warn' : 'plain' },
    { icon: Languages, label: 'עברית', value: HEBREW_LABEL[hebState], tone: hebState === 'documented' ? 'ok' : hebState === 'partial' || hebState === 'unknown' ? 'plain' : 'bad' },
  ]
  return (
    <ul className={`flex flex-wrap gap-1.5 ${compact ? '' : 'gap-2'}`} aria-label="מצב היכולת">
      {items.map((it) => {
        const Icon = it.tone === 'ok' ? Check : it.tone === 'plain' ? CircleDashed : CircleHelp
        return (
          <li key={it.label}>
            <Tag tone={it.tone}>
              <Icon size={13} aria-hidden="true" />
              {!compact && <span className="font-normal opacity-80">{it.label}:</span>}
              {compact ? `${it.label}: ${it.value}` : it.value}
            </Tag>
          </li>
        )
      })}
    </ul>
  )
}

export function PageHead({ title, lead, children, art }: { title: ReactNode; lead?: ReactNode; children?: ReactNode; art?: ReactNode }) {
  return (
    <section className="relative mx-auto max-w-[1240px] px-5 pb-8 pt-10 md:px-8 md:pt-14">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl animate-rise">
          <h1 className="display text-[40px] md:text-[58px]">{title}</h1>
          {lead && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-2 md:text-xl">{lead}</p>}
          {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
        </div>
        {art}
      </div>
    </section>
  )
}

export function Section({ title, lead, children, id, className = '' }: { title?: ReactNode; lead?: ReactNode; children: ReactNode; id?: string; className?: string }) {
  return (
    <section id={id} className={`mx-auto max-w-[1240px] px-5 py-10 md:px-8 ${className}`}>
      {title && <h2 className="display text-3xl md:text-[40px]">{title}</h2>}
      {lead && <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-ink-2">{lead}</p>}
      <div className={title ? 'mt-7' : ''}>{children}</div>
    </section>
  )
}

export function PreparedLabel() {
  return (
    <Tag tone="plain" className="border border-line bg-white">
      <CircleDashed size={13} aria-hidden="true" /> דוגמה מוכנה מראש, חומר סינתטי
    </Tag>
  )
}

export function Meter({ value, label, color = '#2b3cff' }: { value: number; label: string; color?: string }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-paper-3" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value * 100)} aria-label={label}>
      <div className="h-full rounded-full transition-all duration-500" style={{ width: `${Math.max(3, value * 100)}%`, background: color }} />
    </div>
  )
}
