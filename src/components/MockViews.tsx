import type { ReactNode } from 'react'
import { BookOpenText, Sparkles, FileText, Table2, Video, ClipboardList, Smartphone, MessageSquareText, AlertTriangle } from 'lucide-react'
import type { AppKind, View } from '../content/demos'

/** Neutral app frames: product name as text, no vendor logos or trade dress. */
const APP: Record<AppKind, { name: string; icon: typeof FileText; tint: string }> = {
  notebook: { name: 'Gemini Notebook', icon: BookOpenText, tint: '#e6f0fb' },
  gemini: { name: 'Gemini', icon: Sparkles, tint: '#eef0ff' },
  docs: { name: 'Docs', icon: FileText, tint: '#e8eefb' },
  word: { name: 'Word', icon: FileText, tint: '#e8eefb' },
  sheets: { name: 'Sheets', icon: Table2, tint: '#e6f4ec' },
  excel: { name: 'Excel', icon: Table2, tint: '#e6f4ec' },
  meet: { name: 'Meet', icon: Video, tint: '#e6f3f1' },
  forms: { name: 'Forms', icon: ClipboardList, tint: '#efe9fb' },
  appsheet: { name: 'AppSheet', icon: Smartphone, tint: '#e8f1fb' },
}

export function AppFrame({ app, title, children }: { app: AppKind; title?: string; children: ReactNode }) {
  const A = APP[app]
  const Icon = A.icon
  return (
    <figure className="overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_20px_50px_-30px_rgba(20,22,26,.45)]">
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5" style={{ background: A.tint }}>
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="h-2.5 w-2.5 rounded-full bg-[#e5a39a]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#e8cf8a]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#9fd3a9]" />
        </span>
        <span className="flex items-center gap-1.5 text-[13px] font-semibold text-ink-2">
          <Icon size={15} aria-hidden="true" /> <span className="ltr">{A.name}</span>
        </span>
        {title && <span className="mr-auto truncate text-[13px] text-muted">{title}</span>}
      </div>
      <div className="p-4 md:p-5">{children}</div>
    </figure>
  )
}

export function ViewRender({ view }: { view: View }) {
  if (view.type === 'chat')
    return (
      <AppFrame app={view.app}>
        <div className="flex justify-start">
          <div className="max-w-[85%] rounded-2xl rounded-tr-md bg-paper-2 px-4 py-2.5 text-[15px]">
            <MessageSquareText size={14} className="mb-1 inline text-muted" aria-hidden="true" /> {view.prompt}
          </div>
        </div>
        <div className="mt-4 flex gap-3">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-volt-soft text-volt" aria-hidden="true">
            <Sparkles size={16} />
          </span>
          <div className="space-y-2 text-[15.5px] leading-relaxed">
            {view.answer.map((l, i) => (
              <p key={i}>{l}</p>
            ))}
          </div>
        </div>
      </AppFrame>
    )
  if (view.type === 'table')
    return (
      <AppFrame app={view.app} title={view.title}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[420px] border-collapse text-[14.5px]">
            <caption className="pb-3 text-right text-[15px] font-bold">{view.title}</caption>
            <thead>
              <tr>
                {view.columns.map((c) => (
                  <th key={c} scope="col" className="border-b-2 border-ink/80 px-3 py-2 text-right text-[13px] font-semibold text-ink-2">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {view.rows.map((r, i) => {
                const flagged = view.flag?.includes(i)
                return (
                  <tr key={i} className={flagged ? 'bg-warn-soft' : i % 2 ? 'bg-paper/60' : ''}>
                    {r.map((c, j) => (
                      <td key={j} className="border-b border-line px-3 py-2.5 align-top">
                        {j === 0 && flagged && <AlertTriangle size={14} className="ml-1 inline text-warn" aria-label="שורה שדורשת תשומת לב" />}
                        {c}
                      </td>
                    ))}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </AppFrame>
    )
  return (
    <AppFrame app={view.app} title={view.title}>
      <div className="mx-auto max-w-[560px] space-y-3 rounded-xl border border-line bg-white px-6 py-6 text-[15.5px] leading-relaxed shadow-sm">
        <div className="text-lg font-bold">{view.title}</div>
        {view.paras.map((p, i) => (
          <div key={i} className="grid gap-1">
            <p className={p.mark === 'suggest' ? 'text-teal underline decoration-teal decoration-2 underline-offset-4' : p.mark === 'strike' ? 'text-bad line-through' : p.mark === 'comment' ? 'bg-[#fff2c2]' : ''}>{p.text}</p>
            {p.note && (
              <span className={`w-fit rounded-lg px-2 py-1 text-[12.5px] ${p.mark === 'comment' ? 'bg-[#fff2c2] text-warn' : p.mark === 'suggest' ? 'bg-[#d8efec] text-teal' : 'bg-bad-soft text-bad'}`}>
                {p.mark === 'comment' ? 'תגובה' : p.mark === 'suggest' ? 'הצעת שינוי' : 'מחיקה מוצעת'} · {p.note}
              </span>
            )}
          </div>
        ))}
      </div>
    </AppFrame>
  )
}
