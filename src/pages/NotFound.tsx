import { Btn } from '../components/ui'
import { Mascot } from '../components/Mascot'

export function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-20 text-center">
      <Mascot mood="think" size={120} />
      <h1 className="display mt-4 text-4xl">הדרך הזאת לא במפה</h1>
      <p className="mt-2 text-ink-2">אולי הקישור השתנה. נחזור להתחלה?</p>
      <Btn to="/" className="mt-6">
        לעמוד הבית
      </Btn>
    </div>
  )
}
