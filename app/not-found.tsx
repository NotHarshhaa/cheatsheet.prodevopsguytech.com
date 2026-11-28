import type { Metadata } from 'next'
import Link from 'next/link'
import { HomeLayout } from 'fumadocs-ui/layouts/home'
import { SiteFooter } from '@/components/site-footer'
import { SearchTrigger } from '@/components/search-trigger'
import { baseOptions } from '@/lib/layout.shared'
import { button } from '@/lib/button'

export const metadata: Metadata = { title: 'Page not found' }

/** Unknown URLs and `notFound()` calls land here, inside the site header and frame. */
export default function NotFound() {
  return (
    <HomeLayout {...baseOptions()}>
      <main className="mx-auto w-full max-w-[80rem] flex-1 border-b border-fd-border sm:border-x">
        <section className="px-6 py-24 sm:px-10 sm:py-32">
          <div className="mb-3 font-mono text-xs uppercase tracking-[0.08em] text-fd-primary">
            HTTP 404 // Route Not Found
          </div>
          <h1 className="text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
            This page doesn&apos;t exist.
          </h1>
          <p className="mt-4 max-w-md text-pretty leading-relaxed text-fd-muted-foreground">
            It may have moved when the cheatsheets were reorganized. Search across all 35 tools, or
            start from one of these.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/docs" className={button('primary')}>
              Browse Cheatsheets
            </Link>
            <SearchTrigger />
            <Link href="/" className={button('secondary')}>
              Go to Home
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </HomeLayout>
  )
}
