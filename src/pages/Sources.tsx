import { useMemo, useState } from 'react'
import { ExternalLink, Search, ShieldCheck, Accessibility, Database, Ban } from 'lucide-react'
import { PageHead, Section, Tag } from '../components/ui'
import { SOURCES } from '../content/sources'
import { CAPABILITIES, POLICY_PROFILE, effectivePolicy } from '../content/capabilities'
import { CONTENT_VERSION, HEBREW_LABEL, POLICY_LABEL, STAGE_LABEL, TRI_LABEL, VERIFIED_AT } from '../content/meta'
import { normalize } from '../lib/engine'
import { set } from '../lib/store'

export function Sources() {
  const [q, setQ] = useState('')
  const list = useMemo(() => {
    const n = normalize(q)
    return SOURCES.filter((s) => !n || normalize(`${s.id} ${s.title} ${s.claim} ${s.publisher}`).includes(n))
  }, [q])
  return (
    <>
      <PageHead title="מקורות, מדיניות ונגישות" lead="כל טענה באפליקציה נשענת על מקור עם תאריך אימות. פרופיל המדיניות מנוהל כתוכן, בנפרד מהקוד, וההמלצות משתנות לפיו." />

      <Section title="פרופיל המדיניות">
        <div className="grid gap-5 lg:grid-cols-[1fr_1.4fr]">
          <div className="rounded-[28px] bg-ink p-6 text-paper">
            <ShieldCheck className="text-mint" aria-hidden="true" />
            <div className="display mt-3 text-[30px]">{POLICY_PROFILE.name}</div>
            <dl className="mt-4 grid gap-2 text-[14.5px]">
              <div className="flex justify-between gap-3 border-b border-paper/15 pb-2">
                <dt className="text-paper/60">מהדורה</dt>
                <dd>{POLICY_PROFILE.edition}</dd>
              </div>
              <div className="flex justify-between gap-3 border-b border-paper/15 pb-2">
                <dt className="text-paper/60">נבדק</dt>
                <dd className="num">{POLICY_PROFILE.reviewedAt}</dd>
              </div>
              <div className="flex justify-between gap-3 border-b border-paper/15 pb-2">
                <dt className="text-paper/60">סקירה הבאה</dt>
                <dd className="num">{POLICY_PROFILE.reviewBy}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-paper/60">בעלים</dt>
                <dd>{POLICY_PROFILE.owner}</dd>
              </div>
            </dl>
            <p className="mt-4 text-[14px] leading-relaxed text-paper/80">{POLICY_PROFILE.note}</p>
            <p className="mt-3 text-[13px] text-paper/60">שחזור גרסת תוכן לא מחזיר לתוקף היתר שבוטל. פרופיל שפג תוקפו מאפשר למידה בלבד.</p>
          </div>
          <div className="overflow-x-auto rounded-[28px] border border-line bg-white">
            <table className="w-full min-w-[620px] text-[14px]">
              <caption className="p-4 text-right text-[16px] font-bold">מצב לפי יכולת: חמישה תגים נפרדים</caption>
              <thead>
                <tr className="bg-paper-2 text-right text-[12.5px] text-muted">
                  <th className="p-3 font-semibold">יכולת</th>
                  <th className="p-3 font-semibold">מוצר</th>
                  <th className="p-3 font-semibold">רישוי</th>
                  <th className="p-3 font-semibold">הפעלה</th>
                  <th className="p-3 font-semibold">היתר</th>
                  <th className="p-3 font-semibold">עברית</th>
                </tr>
              </thead>
              <tbody>
                {CAPABILITIES.map((c) => {
                  const p = effectivePolicy(c.id)
                  return (
                    <tr key={c.id} className="border-t border-line align-top">
                      <th scope="row" className="p-3 text-right">
                        <div className="font-semibold">{c.name}</div>
                        {c.aliases[0] && <div className="text-[12px] font-normal text-muted">גם: {c.aliases.slice(0, 2).join(', ')}</div>}
                      </th>
                      <td className="whitespace-nowrap p-3">{STAGE_LABEL[c.stage]}</td>
                      <td className="whitespace-nowrap p-3" title={c.licenseNote}>
                        {TRI_LABEL[c.license]}
                      </td>
                      <td className="whitespace-nowrap p-3 text-muted">לא נבדק</td>
                      <td className="p-3">
                        <Tag tone={p === 'approved' ? 'ok' : p === 'unknown' ? 'warn' : 'plain'} className="whitespace-nowrap">{POLICY_LABEL[p]}</Tag>
                      </td>
                      <td className="p-3" title={c.hebrewNote}>
                        {HEBREW_LABEL[c.hebrew]}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      <Section title="עקרונות">
        <ul className="grid gap-4 md:grid-cols-3">
          <li className="card p-5">
            <Ban className="text-bad" aria-hidden="true" />
            <div className="mt-3 text-[17px] font-bold">בלי מודל שפה ובלי חיבורים</div>
            <p className="mt-1 text-[14.5px] text-ink-2">אין העלאת קבצים, הדבקת מסמכים, OAuth או קריאה ל־API של מודל. ההתאמה רצה בדפדפן, בכללים שקופים.</p>
          </li>
          <li className="card p-5">
            <Database className="text-teal" aria-hidden="true" />
            <div className="mt-3 text-[17px] font-bold">תוכן בנפרד מהקוד</div>
            <p className="mt-1 text-[14.5px] text-ink-2">
              הקטלוג, ההדגמות, הפרופיל והמקורות נמצאים בתיקיית <span className="ltr mono">src/content</span>. גרסת תוכן <span className="num">{CONTENT_VERSION}</span>, אומתה ב־<span className="num">{VERIFIED_AT}</span>.
            </p>
          </li>
          <li className="card p-5">
            <Accessibility className="text-volt" aria-hidden="true" />
            <div className="mt-3 text-[17px] font-bold">נגישות</div>
            <p className="mt-1 text-[14.5px] text-ink-2">יעד הנדסי: WCAG 2.2 ברמה AA. ניווט מקלדת, מיקוד גלוי, תוויות לקורא מסך, כתוביות ותמליל לכל סרטון, ובלי וידאו שמתנגן לבד עם קול.</p>
          </li>
        </ul>
      </Section>

      <Section title="מקורות" lead={`${SOURCES.length} מקורות. דפי עזרה מתעדכנים, ולפעמים יש פער בין דף עזרה להודעת השקה. במקרה כזה הכרטיס מסומן "נדרש אימות".`}>
        <label className="relative block max-w-xl">
          <span className="visually-hidden">חיפוש מקור</span>
          <Search size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="חיפוש מקור" className="w-full rounded-full border border-line bg-white py-2.5 pl-4 pr-11" />
        </label>
        <ul className="mt-5 grid gap-2 md:grid-cols-2">
          {list.map((s) => (
            <li key={s.id}>
              <a
                href={s.url ?? '#'}
                target="_blank"
                rel="noreferrer noopener"
                onClick={() => set((st) => ({ sourcesOpened: st.sourcesOpened + 1 }))}
                className="lift flex h-full items-start gap-3 rounded-2xl border border-line bg-white p-4"
              >
                <span className="num mt-0.5 w-9 shrink-0 text-[13px] text-muted">{s.id}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-semibold">{s.claim}</span>
                  <span className="ltr mt-0.5 block truncate text-[12.5px] text-muted">
                    {s.publisher}: {s.title}
                  </span>
                </span>
                <ExternalLink size={15} className="mt-1 shrink-0 text-muted" aria-label="(נפתח בחלון חדש)" />
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
