/**
 * "Before you upload": a teaching version of an information traffic-light model.
 * Illustration only. The binding classification is the organisation's own policy.
 */

export type Light = 'green' | 'yellow' | 'red'

export const LIGHTS: Record<Light, { name: string; rule: string; color: string; soft: string; ink: string }> = {
  green: { name: 'ירוק', rule: 'מותר לעבוד עליו בסביבה הארגונית המאושרת.', color: '#0f9d6e', soft: '#dff4ea', ink: '#0b4d37' },
  yellow: { name: 'צהוב', rule: 'רק בסביבה הארגונית, בכלי שאושר לסוג המידע הזה, ואחרי מחשבה: אולי אפשר להסתפק בפחות.', color: '#c97a06', soft: '#fbefd2', ink: '#6b4600' },
  red: { name: 'אדום', rule: 'לא מעלים לכלי AI. גם לא "רק לרגע", גם לא בחשבון אחר.', color: '#d63a5a', soft: '#fbe3e8', ink: '#7a1530' },
}

export interface Item {
  id: string
  text: string
  answer: Light
  why: string
}

export const ITEMS: Item[] = [
  { id: 't1', text: 'פסק דין שפורסם באתר בתי המשפט', answer: 'green', why: 'מידע שפורסם לציבור. עדיין בודקים שהתקציר נאמן לפסק הדין.' },
  { id: 't2', text: 'נוסח חוק כפי שפורסם ברשומות', answer: 'green', why: 'מידע ציבורי.' },
  { id: 't3', text: 'טיוטת נוהל פנימי של היחידה', answer: 'yellow', why: 'מידע פנימי. בסביבה הארגונית ובכלי שאושר, כן. בכלי פרטי, לא.' },
  { id: 't4', text: 'סיכום ישיבת צוות על תוכנית עבודה', answer: 'yellow', why: 'פנימי, בלי פרטים אישיים. מותר בסביבה הארגונית, לפי המדיניות.' },
  { id: 't5', text: 'טבלת נתונים מצרפיים, בלי שמות ובלי מספרי זהות', answer: 'yellow', why: 'מצרפי ולא מזהה, אבל עדיין מידע של הארגון. ודאו שאי אפשר לזהות אדם מצירוף נתונים.' },
  { id: 't6', text: 'פנייה של אזרח עם שם, כתובת ומספר זהות', answer: 'red', why: 'מידע אישי מזהה. אם צריך עזרה בניסוח, מוחקים את הפרטים ומשאירים את העובדות.' },
  { id: 't7', text: 'חומר חקירה בתיק פתוח', answer: 'red', why: 'מידע רגיש במיוחד. לא בכלי AI, אלא אם נקבע אחרת במפורש.' },
  { id: 't8', text: 'חוות דעת משפטית חסויה', answer: 'red', why: 'חיסיון לא נשמר אוטומטית בכלי. נשארים בסביבה שאושרה לחומר הזה.' },
  { id: 't9', text: 'מסמך מסווג', answer: 'red', why: 'מידע מסווג נשאר בסביבה שאושרה לו.' },
  { id: 't10', text: 'מצגת הדרכה פנימית, בלי פרטים אישיים', answer: 'green', why: 'חומר הדרכה כללי. אם יש בה נתונים פנימיים, הוא הופך לצהוב.' },
]

export const TRAFFIC_NOTE =
  'זו המחשה ללמידה. המודל המחייב, וההגדרה של כל צבע, נקבעים במדיניות הארגון ובהנחיות אבטחת המידע. בכל ספק: שואלים את הממונה על אבטחת המידע, ולא את הכלי.'
