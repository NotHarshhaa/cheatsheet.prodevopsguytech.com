import type { Metadata } from 'next'
import { Code, GitPullRequest, ArrowRight, Heart } from 'lucide-react'
import { GithubIcon } from '@/components/icons'
import { button } from '@/lib/button'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contribute',
  description:
    'Learn how to add new DevOps tools, update CLI flags, and improve cheatsheets via GitHub pull requests.',
  alternates: { canonical: '/contribute' },
}

const CONTRIBUTION_STEPS = [
  {
    step: '01',
    icon: GithubIcon,
    title: 'Fork the Repository',
    description:
      'Fork the cheatsheet repository to your GitHub account to create a clean working branch.',
    link: `${site.repoUrl}/fork`,
    linkText: 'Fork on GitHub',
  },
  {
    step: '02',
    icon: Code,
    title: 'Add or Improve Content',
    description:
      'Add new tools or enhance existing cheatsheets inside content/docs/. Follow clean MDX formatting with frontmatter and language-tagged code blocks.',
    link: `${site.repoUrl}/tree/master/content/docs`,
    linkText: 'Browse Cheatsheets Source',
  },
  {
    step: '03',
    icon: GitPullRequest,
    title: 'Submit a Pull Request',
    description:
      'Open a pull request describing your improvements. Maintainers will review syntax accuracy and merge quickly.',
    link: `${site.repoUrl}/pulls`,
    linkText: 'Open a Pull Request',
  },
]

const GUIDELINES = [
  'Use concise, command-first examples formatted in bash, yaml, dockerfile, or hcl.',
  'Include brief annotations or comments for complex flags or arguments.',
  'Avoid promotional, deprecated, or untested commands.',
  'Ensure every command is verified in a clean container or cloud environment.',
]

export default function ContributePage() {
  return (
    <div className="mx-auto max-w-[80rem] border-x border-fd-border bg-fd-background">
      {/* Header */}
      <section className="border-b border-fd-border px-6 py-14 text-center sm:px-10 sm:py-20">
        <div className="mb-4 inline-flex items-center gap-2 border border-fd-border bg-fd-card px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-fd-foreground">
          <Heart className="size-3 fill-fd-primary text-fd-primary" />
          <span>Community &amp; Open Source</span>
        </div>

        <h1 className="text-3xl font-medium tracking-tight text-fd-foreground sm:text-5xl">
          Contribute to DevOps Cheatsheet
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-fd-muted-foreground">
          Help thousands of engineers worldwide by adding new tools, updating deprecated flags, or
          improving architecture recipes.
        </p>
      </section>

      {/* Steps Section */}
      <section className="border-b border-fd-border px-6 py-12 sm:px-10 sm:py-16">
        <h2 className="mb-2 text-2xl font-medium tracking-tight text-fd-foreground">
          How to Contribute
        </h2>
        <p className="mb-8 font-mono text-xs uppercase tracking-[0.08em] text-fd-muted-foreground">
          Workflow · 3 Steps
        </p>

        <div className="grid-cells grid-cols-1">
          {CONTRIBUTION_STEPS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.step}
                className="flex flex-col items-start justify-between gap-4 bg-fd-background p-6 transition-colors hover:bg-fd-card/50 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-4">
                  <div className="flex size-10 shrink-0 items-center justify-center border border-fd-border bg-fd-card font-mono text-sm font-bold text-fd-primary">
                    <Icon className="size-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 font-mono">
                      <span className="text-xs font-semibold text-fd-primary">
                        STEP {item.step} //
                      </span>
                      <h3 className="text-sm font-semibold text-fd-foreground">{item.title}</h3>
                    </div>
                    <p className="mt-1 max-w-lg text-xs leading-relaxed text-fd-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>

                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className={`${button('secondary')} shrink-0`}
                >
                  <span>{item.linkText}</span>
                  <ArrowRight className="ms-2 size-3.5" />
                </a>
              </div>
            )
          })}
        </div>
      </section>

      {/* Guidelines Box */}
      <section className="border-b border-fd-border bg-fd-card/40 px-6 py-12 sm:px-10 sm:py-16">
        <h2 className="mb-2 text-xl font-medium text-fd-foreground">Contribution Principles</h2>
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.08em] text-fd-muted-foreground">
          Quality Standards
        </p>
        <div className="grid-cells cells-2 sm:grid-cols-2">
          {GUIDELINES.map((rule) => (
            <div
              key={rule}
              className="flex items-start gap-2.5 bg-fd-background p-5 font-mono text-xs text-fd-muted-foreground"
            >
              <span className="mt-1.5 size-1.5 shrink-0 bg-fd-primary" />
              <span>{rule}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
