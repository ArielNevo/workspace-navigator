/** Side-by-side comparison of up to three ways to do one task (spec §8). Fields are fixed. */

export const COMPARE_FIELDS = [
  { key: 'result', label: 'התוצאה' },
  { key: 'tools', label: 'כלים' },
  { key: 'file', label: 'איפה הקובץ' },
  { key: 'collab', label: 'עבודה משותפת' },
  { key: 'ai', label: 'יכולות AI' },
  { key: 'format', label: 'דרישות פורמט' },
  { key: 'license', label: 'רישוי' },
  { key: 'approval', label: 'אישור ארגוני' },
  { key: 'effort', label: 'מאמץ שינוי' },
] as const

export type FieldKey = (typeof COMPARE_FIELDS)[number]['key']
export interface Way {
  name: string
  kind: 'today' | 'add' | 'combine' | 'replace'
  cells: Record<FieldKey, string>
  effort: 1 | 2 | 3
}
export interface CompareTask {
  id: string
  title: string
  ways: Way[]
}

const UNKNOWN_MS = 'נדרש לברר מה מופעל כיום'

export const COMPARE_TASKS: CompareTask[] = [
  {
    id: 'long-doc',
    title: 'להבין נוהל ארוך ולענות על שאלה',
    ways: [
      {
        name: 'כמו היום, ב־Word',
        kind: 'today',
        effort: 1,
        cells: { result: 'קריאה וסיכום ידני', tools: 'Word, חיפוש בתוך המסמך', file: 'במקום הרגיל', collab: 'לפי מה שמופעל', ai: UNKNOWN_MS, format: 'DOCX נשאר', license: 'קיים', approval: 'קיים', effort: 'אפס' },
      },
      {
        name: 'Word, ועוד Gemini Notebook לצדו',
        kind: 'add',
        effort: 1,
        cells: { result: 'טבלת תנאים עם הפניות, ובדיקה שלכם', tools: 'Word ו־Gemini Notebook', file: 'המקור ב־Word. עותק במחברת', collab: 'מחברת משותפת לפי הרשאות', ai: 'שאלות עם הפניות למקור', format: 'DOCX נשאר הקובע', license: 'כלול במהדורה', approval: 'במסלול המאושר בפרופיל ההדגמה', effort: 'נמוך: הרגל של שאלה ובדיקה' },
      },
      {
        name: 'המסמך עובר ל־Docs',
        kind: 'replace',
        effort: 2,
        cells: { result: 'מסמך חי עם Gemini בחלונית', tools: 'Docs', file: 'Drive', collab: 'עריכה משותפת והצעות', ai: 'Gemini בתוך המסמך', format: 'בודקים עימוד, מספור והערות שוליים', license: 'כלול', approval: 'למידה בלבד בפרופיל ההדגמה', effort: 'בינוני: מעבר פורמט ובדיקה' },
      },
    ],
  },
  {
    id: 'status',
    title: 'לרכז סטטוס חודשי מכמה יחידות',
    ways: [
      {
        name: 'כמו היום, קבצי Excel בדואר',
        kind: 'today',
        effort: 1,
        cells: { result: 'איחוד ידני', tools: 'Excel ודואר', file: 'קובץ לכל יחידה', collab: 'אין, או Excel משותף אם מופעל', ai: UNKNOWN_MS, format: 'XLSX', license: 'קיים', approval: 'קיים', effort: 'אפס' },
      },
      {
        name: 'Excel משותף, עם הגדרות אחידות',
        kind: 'add',
        effort: 1,
        cells: { result: 'טבלה אחת עם שדות מוסכמים', tools: 'Excel', file: 'מיקום משותף', collab: 'אם יש OneDrive או SharePoint', ai: UNKNOWN_MS, format: 'XLSX', license: 'קיים', approval: 'קיים', effort: 'נמוך: הגדרות אחידות' },
      },
      {
        name: 'Forms ו־Sheets',
        kind: 'replace',
        effort: 2,
        cells: { result: 'טופס, גיליון אחד ותצוגה ניהולית', tools: 'Forms, ‏Sheets', file: 'Drive', collab: 'כל יחידה בטופס, ריכוז אוטומטי', ai: 'Gemini ב־Sheets לניתוח', format: 'יצוא ל־XLSX הוא צילום מצב', license: 'כלול', approval: 'למידה בלבד בפרופיל ההדגמה', effort: 'בינוני: שדות, בעלים ונוהל' },
      },
    ],
  },
  {
    id: 'meeting',
    title: 'ישיבת צוות שנגמרת בהחלטות',
    ways: [
      {
        name: 'כמו היום',
        kind: 'today',
        effort: 1,
        cells: { result: 'פרוטוקול חופשי', tools: 'Teams או חדר, Word', file: 'במקום הרגיל', collab: 'לפי מה שמופעל', ai: UNKNOWN_MS, format: 'DOCX', license: 'קיים', approval: 'קיים', effort: 'אפס' },
      },
      {
        name: 'אותה ישיבה, וטבלת החלטות',
        kind: 'add',
        effort: 1,
        cells: { result: 'החלטה, אחראי ומועד לכל שורה', tools: 'כל כלי, ו־Gemini להכנת סדר יום', file: 'בכלי המעקב הקיים', collab: 'אישור המשתתפים', ai: 'Gemini לסדר יום ולפירוק סיכום', format: 'כל פורמט', license: 'כלול', approval: 'Gemini app במסלול המאושר בפרופיל', effort: 'נמוך: שיטה' },
      },
      {
        name: 'Meet עם סיכום אוטומטי',
        kind: 'replace',
        effort: 2,
        cells: { result: 'טיוטת סיכום אוטומטית', tools: 'Meet', file: 'Drive (תלות)', collab: 'משותף למשתתפים', ai: 'Take notes for me', format: 'מסמך Docs', license: 'לפי מהדורה', approval: 'נדרש אימות: תלוי ב־Drive וב־Docs', effort: 'בינוני, ועברית לא אומתה' },
      },
    ],
  },
  {
    id: 'requests',
    title: 'לנהל בקשות חוזרות (רכש קטן, שירות פנימי)',
    ways: [
      {
        name: 'כמו היום, דואר וטבלה',
        kind: 'today',
        effort: 1,
        cells: { result: 'מעקב ידני', tools: 'Outlook ו־Excel', file: 'קובץ בתיקייה', collab: 'מוגבלת', ai: UNKNOWN_MS, format: 'XLSX', license: 'קיים', approval: 'קיים', effort: 'אפס' },
      },
      {
        name: 'AppSheet מעל Excel בענן',
        kind: 'combine',
        effort: 3,
        cells: { result: 'יישום עם שלבים ובעלים', tools: 'AppSheet ו־Excel', file: 'Excel ב־OneDrive או SharePoint Online נשאר הקובע', collab: 'לפי תפקיד ביישום', ai: 'חילוץ וסיווג לפי רישוי', format: 'XLSX בלבד', license: 'נדרש לברר ליוצר ולמשתמשים', approval: 'למידה בלבד בפרופיל ההדגמה', effort: 'גבוה: הרשאות, נעילות, מסלול מידע' },
      },
      {
        name: 'Power Apps',
        kind: 'today',
        effort: 3,
        cells: { result: 'יישום מעל נתוני Microsoft', tools: 'Power Apps', file: 'SharePoint או Dataverse', collab: 'לפי תפקיד', ai: UNKNOWN_MS, format: 'לפי מקור', license: UNKNOWN_MS, approval: UNKNOWN_MS, effort: 'גבוה' },
      },
    ],
  },
]

/** Organisation-level route simulator (module 3): On Top, staged, or full replacement. */
export interface SimQ {
  id: string
  title: string
  options: { label: string; ontop: number; staged: number; full: number; risk?: string }[]
}
export const SIM: SimQ[] = [
  {
    id: 'macro',
    title: 'כמה תהליכים נשענים על מאקרו, Power Query או תוספי Office?',
    options: [
      { label: 'כמעט אף אחד', ontop: 0, staged: 1, full: 2 },
      { label: 'מעטים, ידועים', ontop: 1, staged: 2, full: 0, risk: 'צריך סקר תלות ובדיקת הסבה לתהליכים המאקרו הידועים.' },
      { label: 'הרבה, או שלא ידוע', ontop: 3, staged: 1, full: -2, risk: 'VBA לא רץ ב־Sheets. החלפה בלי סקר תלות מסכנת תהליכים קריטיים.' },
    ],
  },
  {
    id: 'legal',
    title: 'כמה מהעבודה היא מסמכים בעימוד מחייב (משפטי, רגולטורי)?',
    options: [
      { label: 'מעט', ontop: 0, staged: 1, full: 2 },
      { label: 'חלק משמעותי', ontop: 2, staged: 2, full: 0, risk: 'נאמנות מסמך: מספור, הערות שוליים, הפניות, RTL והדפסה ל־PDF נבדקים על מסמכים אמיתיים.' },
      { label: 'רוב העבודה', ontop: 3, staged: 1, full: -2, risk: 'מעבר פורמט במסמכים מחייבים הוא סיכון מהותי. עדיף להשאיר ב־Word ולהוסיף AI לצדו.' },
    ],
  },
  {
    id: 'offline',
    title: 'עד כמה העובדים צריכים לעבוד בלי רשת?',
    options: [
      { label: 'כמעט אף פעם', ontop: 0, staged: 1, full: 2 },
      { label: 'לפעמים', ontop: 1, staged: 2, full: 0, risk: 'עבודה לא מקוונת דורשת הגדרה מוקדמת בדפדפן ומדיניות IT.' },
      { label: 'הרבה, בשטח', ontop: 3, staged: 1, full: -1, risk: 'לעובדי שטח, Office מקומי נשאר פתרון טוב יותר.' },
    ],
  },
  {
    id: 'm365',
    title: 'מה מצב Microsoft היום?',
    options: [
      { label: 'Office מקומי, בלי ענן', ontop: 1, staged: 2, full: 1 },
      { label: 'Microsoft 365 פעיל, עם OneDrive ו־Teams', ontop: 2, staged: 1, full: 0, risk: 'עלות Microsoft לא נעלמת ב־On Top. מודדים את הערך הנוסף מול הפעלה טובה של הקיים.' },
      { label: 'סביבה מעורבת עם כמה כלים', ontop: 1, staged: 2, full: 1, risk: 'פיצול מידע והרשאות. מגדירים תפקיד לכל כלי ובעלות על מידע.' },
    ],
  },
  {
    id: 'collab',
    title: 'כמה מהעבודה היא שיתופית ומהירה, בכמה יחידות?',
    options: [
      { label: 'מעט', ontop: 2, staged: 1, full: 0 },
      { label: 'בינוני', ontop: 1, staged: 2, full: 1 },
      { label: 'רוב העבודה', ontop: 0, staged: 2, full: 2 },
    ],
  },
  {
    id: 'mail',
    title: 'האם מערכת הדואר והיומנים בתחום ההחלטה?',
    options: [
      { label: 'לא. הדואר נשאר', ontop: 2, staged: 1, full: -1 },
      { label: 'אולי, בשלב מאוחר', ontop: 1, staged: 2, full: 0, risk: 'תקופת דו־קיום: Split Delivery, ‏Calendar Interop וסנכרון ספר כתובות.' },
      { label: 'כן, כחלק מהמעבר', ontop: 0, staged: 1, full: 2, risk: 'החלפת דואר היא פרויקט תשתית: כתובות, תיבות משותפות, ארכיון, ניתוב ומכשירים.' },
    ],
  },
  {
    id: 'goal',
    title: 'מה המטרה העיקרית?',
    options: [
      { label: 'להוסיף AI וידע בלי לשבש', ontop: 3, staged: 1, full: 0 },
      { label: 'לשפר כמה תהליכים מוגדרים', ontop: 1, staged: 3, full: 0 },
      { label: 'לפשט את תשתית ה־IT לטווח ארוך', ontop: 0, staged: 1, full: 3, risk: 'חיסכון ברישוי נספר רק אחרי שאפשר לבטל רישיונות בפועל, בלי לפגוע בתהליכים תלויים.' },
    ],
  },
]

export const SIM_RESULT = {
  ontop: {
    name: 'On Top: תוספת לצד Office',
    line: 'Office נשאר. Workspace נכנס כשכבת AI, ידע ועבודה משותפת בתהליכים שנבחרו.',
    first: ['Gemini app ו־Gemini Notebook לצד Word ו־Excel', '"על גבי" הוא גשר: לכל יחידה רבעון יעד למעבר לדואר, יומן וקבצים', 'מקור קובע אחד לכל תהליך משולב', 'פיילוט של 40 עד 60 משתתפים על 4 עד 6 משימות'],
  },
  staged: {
    name: 'מעבר מדורג, תהליך אחרי תהליך',
    line: 'בוחרים תהליכים מתאימים, בודקים תאימות, ומעבירים אחד בכל פעם. Office נשאר במה שתלוי בו.',
    first: ['רשימת מועמדים: טבלת סטטוס, מסמך צוות, סקר, פורטל ידע', 'סקר תלות ל־5 עד 10 קבצים קריטיים', 'תוכנית דו־קיום לדואר וליומנים, אם רלוונטי'],
  },
  full: {
    name: 'החלפה מלאה, כפרויקט',
    line: 'מעבר של סביבת העבודה. החלטה נפרדת מהפעלת תרחיש אחד, עם תוכנית מיגרציה, הדרכה ודו־קיום.',
    first: ['מיפוי מאקרו, מסמכים מחייבים ותוספים לפני החלטה', 'תכנון זהות (IdP), דואר, ארכיון ומכשירים', 'תקציב לעלות כוללת, לא רק לרישיונות'],
  },
}
