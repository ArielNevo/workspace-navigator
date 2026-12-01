import type { Audience, Domain, Env, HebrewState, PolicyState, ProductStage, Track, Tri } from './types'

export const CONTENT_VERSION = '1.0'
export const VERIFIED_AT = '1.12.2026'

export const DOMAINS: Record<Domain, { label: string; ask: string; blurb: string; color: string; ink: string }> = {
  understand: { label: 'להבין חומר', ask: 'להבין מסמך או חבילת חומר', blurb: 'נהלים ארוכים, השוואות וקליטה', color: '#a2d2f3', ink: '#0b3a5c' },
  write: { label: 'לכתוב ולהציג', ask: 'לנסח, לכתוב או להציג', blurb: 'הסברים, חלופות ומצגות', color: '#f3c9a6', ink: '#7a3b12' },
  meet: { label: 'לנהל ישיבה', ask: 'לנהל ישיבה ולסגור החלטות', blurb: 'סדר יום, החלטות ואחראים', color: '#a9e7cb', ink: '#0e4d36' },
  share: { label: 'לעבוד בצוות', ask: 'לעבוד יחד על אותו תוצר', blurb: 'מסמך אחד, אישור ותיק צוות', color: '#d9cdf5', ink: '#3d2a7a' },
  data: { label: 'לרכז נתונים', ask: 'לרכז נתונים ותמונת מצב', blurb: 'סטטוס, דיווחים ונוסחאות', color: '#f5e29a', ink: '#5c4600' },
  automate: { label: 'לשפר תהליך חוזר', ask: 'לשפר תהליך שחוזר על עצמו', blurb: 'יישומים, רצפים והוראות קבועות', color: '#b9dcd8', ink: '#00423e' },
}
export const DOMAIN_ORDER: Domain[] = ['understand', 'write', 'meet', 'share', 'data', 'automate']

export const AUDIENCES: Record<Audience, { label: string; short: string; question: string; output: string }> = {
  employee: { label: 'עובד או עובדת', short: 'עובד', question: 'במה זה עוזר לי במשימה הקרובה?', output: 'שלושה שימושים, דוגמה ותבנית עבודה' },
  manager: { label: 'מנהל צוות או יחידה', short: 'מנהל', question: 'איזה תהליך כדאי לשנות, ומה נרוויח?', output: 'תוכנית ניסוי, מדד הצלחה ותלויות' },
  lead: { label: 'מוביל הטמעה או אנליסט', short: 'מוביל הטמעה', question: 'איך מחברים כלים ונתונים לתהליך?', output: 'מתכון עבודה, גבולות ומסלול הרחבה' },
  admin: { label: 'מנהל מערכת ובעל מדיניות', short: 'מנהל מערכת', question: 'מה זמין, למי ובאילו תנאים?', output: 'מפת בקרות, תלויות ודו־קיום' },
}

export const TRACKS: Record<Track, { label: string; short: string; line: string; keeps: string; color: string }> = {
  add: { label: 'מוסיפים יכולת ל־Office', short: 'תוספת', line: 'נשארים עם התוצרים המוכרים, ומוסיפים AI וידע מעוגן במקורות.', keeps: 'המסמך ב־Office נשאר הקובע', color: '#2b3cff' },
  combine: { label: 'עובדים בשתי הסביבות', short: 'שילוב', line: 'לכל כלי תפקיד, ולכל נתון מקור קובע אחד.', keeps: 'מוגדר מה מועתק ומה מסונכרן', color: '#006862' },
  replace: { label: 'בוחנים חלופה', short: 'חלופה', line: 'כלי או תהליך אחד עובר, אחרי בדיקת תאימות.', keeps: 'המקור הקובע משתנה, ולכן בודקים קודם', color: '#c5773f' },
}

export const ENVS: Record<Env, string> = {
  local: 'Office מותקן במחשב',
  m365: 'Microsoft 365 בענן',
  mixed: 'סביבה משולבת',
  unsure: 'לא בטוח',
}

export const STAGE_LABEL: Record<ProductStage, string> = {
  ga: 'זמין לכלל',
  rolling: 'בהפצה',
  beta: 'בטא',
  preview: 'תצוגה מקדימה',
  retiring: 'יוצא משימוש',
  unknown: 'לא ידוע',
}
export const TRI_LABEL: Record<Tri, string> = { yes: 'כלול', no: 'רישוי נפרד', unknown: 'נדרש לברר' }
export const HEBREW_LABEL: Record<HebrewState, string> = {
  documented: 'עברית מתועדת',
  partial: 'עברית חלקית',
  'not-verified': 'עברית לא אומתה',
  'not-listed': 'עברית לא ברשימה',
  unknown: 'עברית לא נבדקה',
}
export const POLICY_LABEL: Record<PolicyState, string> = {
  approved: 'במסלול המאושר בפרופיל',
  learning: 'למידה בלבד',
  restricted: 'מוגבל',
  unknown: 'נדרש אימות',
}

/** Old and alternative names map to the same content world (F12). */
export const SYNONYMS: string[][] = [
  ['notebooklm', 'notebook lm', 'gemini notebook', 'נוטבוק', 'מחברת'],
  ['looker studio', 'data studio', 'דשבורד', 'לוח מחוונים'],
  ['gems', 'skills', 'סקילים', 'הוראות חוזרות'],
  ['excel', 'אקסל', 'sheets', 'גיליון', 'נוסחה'],
  ['word', 'וורד', 'docs', 'מסמך'],
  ['powerpoint', 'פאוורפוינט', 'slides', 'מצגת'],
  ['outlook', 'אאוטלוק', 'gmail', 'דואר', 'מייל'],
  ['teams', 'טימס', 'meet', 'chat', 'פגישה', 'ישיבה'],
  ['sharepoint', 'שרפוינט', 'onedrive', 'drive', 'כונן', 'sites'],
  ['copilot', 'קופיילוט', 'gemini', 'ג׳מיני', 'גמיני', 'ai', 'בינה מלאכותית'],
  ['power automate', 'studio', 'אוטומציה', 'flows'],
  ['power apps', 'appsheet', 'אפליקציה'],
  ['vba', 'מאקרו', 'macro', 'apps script'],
]
