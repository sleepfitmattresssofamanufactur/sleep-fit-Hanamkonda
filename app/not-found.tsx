import Link from 'next/link'
import { buttonStyles } from '@/lib/styles'

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-6 px-4 py-20 text-center">
      <p className="eyebrow text-primary">Page not found</p>
      <h1 className="text-balance text-4xl font-extrabold">This page has gone to sleep</h1>
      <p className="leading-relaxed text-muted-foreground">The page you are looking for may have moved. Try one of our collections instead.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/" className={buttonStyles('primary', 'md')}>
          Home
        </Link>
        <Link href="/mattresses" className={buttonStyles('outline', 'md')}>
          Mattresses
        </Link>
        <Link href="/sofas" className={buttonStyles('outline', 'md')}>
          Sofas
        </Link>
      </div>
    </section>
  )
}
