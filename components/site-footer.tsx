import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Logo } from '@/components/logo'
import { site } from '@/lib/site'

const NAV_LINKS = [
  { label: 'Cheatsheets', href: '/docs' },
  { label: 'Roadmap', href: '/getting-started' },
  { label: 'Contribute', href: '/contribute' },
  { label: 'About', href: '/about' },
]

const AGENT_LINKS = [
  { label: '/llms.txt', href: '/llms.txt' },
  { label: '/llms-full.txt', href: '/llms-full.txt' },
  { label: '/docs.md', href: '/docs.md' },
  { label: '/api/mcp', href: '/api/mcp' },
]

export function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-[80rem] border-x border-b border-fd-border bg-fd-background">
      <div className="grid grid-cols-1 divide-y divide-fd-border md:grid-cols-3 md:divide-x md:divide-y-0">
        <div className="p-6 sm:p-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-fd-foreground"
          >
            <Logo className="size-5" />
            <span>{site.name}</span>
          </Link>
          <p className="mt-3 max-w-xs text-xs leading-relaxed text-fd-muted-foreground">
            Open-source DevOps command reference, architecture templates, and incident runbooks.
          </p>
          <p className="mt-4 font-mono text-[11px] text-fd-muted-foreground">
            v{site.version} · MIT License · {site.author}
          </p>
        </div>

        <div className="p-6 sm:p-8">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-fd-primary">
            Navigation
          </div>
          <ul className="mt-3 space-y-2 text-xs">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-fd-muted-foreground transition-colors hover:text-fd-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={site.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-fd-muted-foreground transition-colors hover:text-fd-foreground"
              >
                <span>GitHub Repository</span>
                <ArrowUpRight className="size-3" />
              </a>
            </li>
          </ul>
        </div>

        <div className="p-6 sm:p-8">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-fd-primary">
            AI &amp; Machine Endpoints
          </div>
          <ul className="mt-3 space-y-2 font-mono text-xs">
            {AGENT_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-fd-muted-foreground transition-colors hover:text-fd-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={site.communityUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-sans text-fd-muted-foreground transition-colors hover:text-fd-foreground"
              >
                <span>ProDevOpsGuyTech</span>
                <ArrowUpRight className="size-3" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
