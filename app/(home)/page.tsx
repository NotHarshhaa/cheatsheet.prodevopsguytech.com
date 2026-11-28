import Link from 'next/link'
import {
  Terminal,
  Box,
  Cloud,
  Server,
  GitBranch,
  Shield,
  Network,
  BarChart2,
  ArrowRight,
  Sparkles,
  Zap,
  CheckCircle2,
  CopyCheck,
  Bot,
  Search,
} from 'lucide-react'
import { GithubIcon } from '@/components/icons'
import { HeroTerminal } from '@/components/hero-terminal'
import { IncidentQuickCommands } from '@/components/incident-quick-commands'
import { CliCopyBox } from '@/components/cli-copy-box'
import { SearchTrigger } from '@/components/search-trigger'
import { button } from '@/lib/button'
import { site } from '@/lib/site'

const CATEGORIES = [
  {
    code: 'MOD-01',
    slug: 'containerization',
    title: 'Containerization & K8s',
    icon: Box,
    description:
      'Docker engine commands, multi-stage builds, kubectl references, and Helm package deployment.',
    tools: [
      { name: 'Docker', href: '/docs/containerization/docker' },
      { name: 'Kubernetes', href: '/docs/containerization/kubernetes' },
      { name: 'Helm', href: '/docs/containerization/helm' },
      { name: 'Podman', href: '/docs/containerization/podman' },
      { name: 'CRI-O', href: '/docs/containerization/cri-o' },
      { name: 'OpenShift', href: '/docs/containerization/openshift' },
    ],
    link: '/docs/containerization/docker',
  },
  {
    code: 'MOD-02',
    slug: 'ci-cd',
    title: 'CI/CD Automation',
    icon: Terminal,
    description:
      'Workflow syntax, matrix testing, self-hosted runners, artifact uploads, and deploy stages.',
    tools: [
      { name: 'GitHub Actions', href: '/docs/ci-cd/github-actions' },
      { name: 'GitLab CI', href: '/docs/ci-cd/gitlab-ci' },
      { name: 'Jenkins', href: '/docs/ci-cd/jenkins' },
      { name: 'CircleCI', href: '/docs/ci-cd/circleci' },
    ],
    link: '/docs/ci-cd/github-actions',
  },
  {
    code: 'MOD-03',
    slug: 'cloud',
    title: 'Cloud Architecture',
    icon: Cloud,
    description:
      'AWS CLI reference, Azure ARM templates, gcloud commands, EKS clusters, and Terraform on AWS.',
    tools: [
      { name: 'AWS', href: '/docs/cloud/aws' },
      { name: 'Microsoft Azure', href: '/docs/cloud/azure' },
      { name: 'Google Cloud', href: '/docs/cloud/gcp' },
      { name: 'EKS on AWS', href: '/docs/cloud/kubernetes-on-aws' },
      { name: 'Terraform on AWS', href: '/docs/cloud/terraform-on-aws' },
    ],
    link: '/docs/cloud/aws',
  },
  {
    code: 'MOD-04',
    slug: 'infrastructure-management',
    title: 'Infrastructure as Code',
    icon: Server,
    description:
      'Terraform state locking, declarative HCL modules, Ansible playbooks, Chef recipes, and Puppet.',
    tools: [
      { name: 'Terraform', href: '/docs/infrastructure-management/terraform' },
      { name: 'Ansible', href: '/docs/infrastructure-management/ansible' },
      { name: 'Chef', href: '/docs/infrastructure-management/chef' },
      { name: 'Puppet', href: '/docs/infrastructure-management/puppet' },
    ],
    link: '/docs/infrastructure-management/terraform',
  },
  {
    code: 'MOD-05',
    slug: 'version-control',
    title: 'Version Control',
    icon: GitBranch,
    description:
      'Trunk-based Git workflows, interactive rebase, branch permissions, and repository hooks.',
    tools: [
      { name: 'GitHub & Git', href: '/docs/version-control/github' },
      { name: 'GitLab', href: '/docs/version-control/gitlab' },
      { name: 'Bitbucket', href: '/docs/version-control/bitbucket' },
    ],
    link: '/docs/version-control/github',
  },
  {
    code: 'MOD-06',
    slug: 'security',
    title: 'Security & Secrets',
    icon: Shield,
    description:
      'HashiCorp Vault dynamic engines, Trivy vulnerability scanning, and SonarQube static analysis.',
    tools: [
      { name: 'HashiCorp Vault', href: '/docs/security/hashicorp-vault' },
      { name: 'Trivy', href: '/docs/security/trivy' },
      { name: 'SonarQube', href: '/docs/security/sonarqube' },
      { name: 'AquaSec', href: '/docs/security/aquasec' },
    ],
    link: '/docs/security/hashicorp-vault',
  },
  {
    code: 'MOD-07',
    slug: 'networking',
    title: 'Networking & Mesh',
    icon: Network,
    description:
      'Istio traffic management, Consul service discovery, Envoy proxy filters, and Linkerd mTLS.',
    tools: [
      { name: 'Istio', href: '/docs/networking/istio' },
      { name: 'Consul', href: '/docs/networking/consul' },
      { name: 'Envoy', href: '/docs/networking/envoy' },
      { name: 'Linkerd', href: '/docs/networking/linkerd' },
    ],
    link: '/docs/networking/istio',
  },
  {
    code: 'MOD-08',
    slug: 'monitoring',
    title: 'Observability & Metrics',
    icon: BarChart2,
    description:
      'Prometheus PromQL queries, Grafana visualization dashboards, ELK stack, and AWS CloudWatch.',
    tools: [
      { name: 'Prometheus', href: '/docs/monitoring/prometheus' },
      { name: 'Grafana', href: '/docs/monitoring/grafana' },
      { name: 'ELK Stack', href: '/docs/monitoring/elk-stack' },
      { name: 'CloudWatch', href: '/docs/monitoring/cloudwatch' },
      { name: 'Nagios', href: '/docs/monitoring/nagios' },
    ],
    link: '/docs/monitoring/prometheus',
  },
]

const STATS = [
  { value: '35', label: 'Tool Cheatsheets', detail: 'Focused CLI & manifest references', tag: 'CATALOG' },
  { value: '8', label: 'Architecture Hubs', detail: 'End-to-end DevOps disciplines', tag: 'PILLARS' },
  { value: 'MD + MCP', label: 'Agent Native', detail: 'Raw /docs/*.md, /llms.txt & MCP', tag: 'PROTOCOL' },
  { value: 'MIT', label: 'Open Source', detail: 'Free and community-maintained', tag: 'LICENSE' },
]

const PIPELINE_STAGES = [
  {
    stage: '01',
    name: 'Code & VCS',
    icon: GitBranch,
    description: 'Trunk-based branching, interactive rebase, Git hooks & PR reviews.',
    tools: ['Git', 'GitHub', 'GitLab'],
    link: '/docs/version-control/github',
  },
  {
    stage: '02',
    name: 'CI/CD Pipelines',
    icon: Terminal,
    description: 'Matrix testing, multi-arch builds, artifact caching & CD rollouts.',
    tools: ['GitHub Actions', 'GitLab CI', 'Jenkins'],
    link: '/docs/ci-cd/github-actions',
  },
  {
    stage: '03',
    name: 'Security & Scan',
    icon: Shield,
    description: 'Container vulnerability triage, static SAST analysis & secrets rotation.',
    tools: ['Vault', 'Trivy', 'SonarQube'],
    link: '/docs/security/hashicorp-vault',
  },
  {
    stage: '04',
    name: 'IaC & Cluster',
    icon: Server,
    description: 'Declarative state provisioning, Kubernetes manifests & Helm charts.',
    tools: ['Terraform', 'Kubernetes', 'Ansible'],
    link: '/docs/containerization/kubernetes',
  },
  {
    stage: '05',
    name: 'Observability',
    icon: BarChart2,
    description: 'PromQL alerts, metric scraping, distributed tracing & log aggregation.',
    tools: ['Prometheus', 'Grafana', 'ELK'],
    link: '/docs/monitoring/prometheus',
  },
]

const FEATURES = [
  {
    icon: Search,
    title: 'Instant Search',
    description:
      'Press ⌘K or Ctrl+K anywhere to find commands, flags, and templates across all 35 cheatsheets.',
    detail: 'Full-text indexed search',
  },
  {
    icon: CheckCircle2,
    title: 'Production Syntax',
    description:
      'Concise CLI flags, HCL blocks, and Kubernetes manifests built for day-to-day operations.',
    detail: 'Linux · macOS · Cloud runtimes',
  },
  {
    icon: Bot,
    title: 'LLM & Agent-Friendly',
    description:
      'Every cheatsheet is exposed as clean Markdown at /docs/*.md, /llms.txt, and /api/mcp.',
    detail: 'Cursor, Claude & agent ready',
  },
  {
    icon: CopyCheck,
    title: 'Copy-Ready Manifests',
    description:
      'Hardened Dockerfiles, GitHub Actions pipelines, and Terraform templates ready to adapt.',
    detail: 'Zero boilerplate friction',
  },
]

const HERO_HIGHLIGHTS = [
  { icon: CheckCircle2, label: 'Tested CLI Syntax' },
  { icon: Box, label: 'Kubernetes & Multi-Cloud' },
  { icon: CopyCheck, label: '1-Click Copy Ready' },
  { icon: Bot, label: 'Agent & MCP Native' },
]

const TRENDING_TAGS = [
  { label: 'kubernetes', path: '/docs/containerization/kubernetes' },
  { label: 'docker', path: '/docs/containerization/docker' },
  { label: 'terraform', path: '/docs/infrastructure-management/terraform' },
  { label: 'github-actions', path: '/docs/ci-cd/github-actions' },
  { label: 'prometheus', path: '/docs/monitoring/prometheus' },
  { label: 'vault', path: '/docs/security/hashicorp-vault' },
  { label: 'aws', path: '/docs/cloud/aws' },
  { label: 'istio', path: '/docs/networking/istio' },
]

/** Pixel-perfect crosshair at hairline grid crossings */
function CellMark() {
  return (
    <div
      aria-hidden="true"
      className="cell-mark pointer-events-none absolute -bottom-[4.5px] -right-[4.5px] z-10 size-[9px]"
    >
      <svg
        viewBox="0 0 9 9"
        className="size-[9px] fill-none stroke-fd-muted-foreground/60"
        strokeWidth="1"
      >
        <line x1="4.5" y1="0" x2="4.5" y2="9" />
        <line x1="0" y1="4.5" x2="9" y2="4.5" />
      </svg>
    </div>
  )
}

export default function HomePage() {
  return (
    <div className="mx-auto max-w-[80rem] border-x border-fd-border bg-fd-background">
      {/* Top Architectural Telemetry Bar */}
      <div className="flex flex-wrap items-center justify-between border-b border-fd-border bg-fd-card/40 px-6 py-2.5 font-mono text-[11px] uppercase tracking-wider text-fd-muted-foreground sm:px-10">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          <span className="font-semibold text-fd-foreground">SYS.STATUS // OPERATIONAL</span>
          <span className="text-fd-border">//</span>
          <span>35 TOOLS · 8 HUBS</span>
        </div>
        <div className="hidden items-center gap-4 text-[10px] sm:flex">
          <span>v{site.version}</span>
          <span>RAW MARKDOWN &amp; MCP</span>
          <span>MIT LICENSE</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-fd-border px-6 py-14 sm:px-10 sm:py-20 lg:py-22">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35] dark:opacity-[0.22] [background-image:linear-gradient(to_right,var(--color-fd-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-fd-border)_1px,transparent_1px)] [background-size:3rem_3rem] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,#000_60%,transparent_100%)]"
        />

        <div className="max-w-4xl">
          <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] leading-[1.06] text-fd-foreground sm:text-6xl lg:text-7xl">
            <span className="block">Production DevOps</span>
            <span className="mt-1 block text-fd-primary">Command Cheatsheets</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-fd-muted-foreground sm:text-lg">
            Battle-tested CLI syntax, cloud infrastructure templates, Kubernetes manifests, and
            incident runbooks — curated for DevOps engineers and SREs who ship to production.
          </p>

          {/* Operational Highlight Chips */}
          <div className="mt-6 flex flex-wrap items-center gap-2 font-mono text-xs text-fd-muted-foreground">
            {HERO_HIGHLIGHTS.map((item) => {
              const Icon = item.icon
              return (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-1.5 border border-fd-border bg-fd-card/80 px-2.5 py-1 text-fd-foreground"
                >
                  <Icon className="size-3.5 text-fd-primary" />
                  <span>{item.label}</span>
                </span>
              )
            })}
          </div>

          {/* Action Buttons + Quick Search Trigger */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/docs" className={button('primary')}>
              <span>Browse All Cheatsheets</span>
              <ArrowRight className="ms-2 size-4" />
            </Link>
            <SearchTrigger />
            <Link href="/getting-started" className={button('secondary')}>
              <Sparkles className="me-2 size-4 text-fd-primary" />
              <span>DevOps Roadmap</span>
            </Link>
            <a
              href={site.githubUrl}
              target="_blank"
              rel="noreferrer"
              className={button('secondary')}
            >
              <GithubIcon className="me-2 size-4" />
              <span>GitHub</span>
            </a>
          </div>

          {/* Raw Agent / CLI Quick Access Bar */}
          <div className="mt-8 max-w-2xl">
            <CliCopyBox command={`curl -sL ${site.url}/llms.txt`} label="Agent & CLI Endpoint" />
          </div>

          {/* Quick Trending Tags Bar */}
          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-fd-border pt-6 font-mono text-xs">
            <span className="me-1 text-[11px] uppercase tracking-wider text-fd-muted-foreground">
              Quick jump:
            </span>
            {TRENDING_TAGS.map((tag) => (
              <Link
                key={tag.label}
                href={tag.path}
                className="border border-fd-border bg-fd-card px-2 py-0.5 text-fd-muted-foreground transition-colors hover:border-fd-primary/50 hover:bg-fd-accent hover:text-fd-foreground"
              >
                #{tag.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Interactive Hero Terminal */}
        <div className="mt-12 sm:mt-16">
          <HeroTerminal />
        </div>
      </section>

      {/* Hairline Grid: Metrics & Statistics */}
      <section className="grid-cells cells-4 sm:grid-cols-2 xl:grid-cols-4 border-b border-fd-border">
        {STATS.map((stat) => (
          <div key={stat.label} className="relative bg-fd-background p-6 sm:p-8">
            <div className="mb-2 flex items-center justify-between">
              <span className="border border-fd-border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-fd-muted-foreground">
                {stat.tag}
              </span>
            </div>
            <div className="font-mono text-3xl font-medium tracking-tight text-fd-foreground sm:text-4xl">
              {stat.value}
            </div>
            <div className="mt-1 font-mono text-xs font-semibold uppercase tracking-wider text-fd-primary">
              {stat.label}
            </div>
            <div className="mt-2 text-xs text-fd-muted-foreground">{stat.detail}</div>
            <CellMark />
          </div>
        ))}
      </section>

      {/* Section Header: Lifecycle Flow */}
      <section className="flex flex-col items-start justify-between gap-4 border-b border-fd-border bg-fd-card/40 px-6 py-10 sm:flex-row sm:items-end sm:px-10">
        <div>
          <h2 className="text-2xl font-medium tracking-tight text-fd-foreground sm:text-3xl">
            End-to-End DevOps Pipeline
          </h2>
          <p className="mt-1 font-mono text-xs uppercase tracking-[0.08em] text-fd-muted-foreground">
            Delivery Lifecycle · 5 Key Stages
          </p>
        </div>
        <p className="max-w-md text-xs text-fd-muted-foreground sm:text-sm">
          Command runbooks structured by software delivery phase, from source control commits to
          production observability.
        </p>
      </section>

      {/* Hairline Grid: 5 Pipeline Stages (stacks cleanly on <lg so zero orphan gap) */}
      <section className="grid-cells grid-cols-1 border-b border-fd-border lg:grid-cols-5">
        {PIPELINE_STAGES.map((stage) => {
          const Icon = stage.icon
          return (
            <Link
              key={stage.stage}
              href={stage.link}
              className="card-link group relative flex flex-col justify-between bg-fd-background p-6 transition-colors hover:bg-fd-accent/40"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-fd-primary">
                    STAGE {stage.stage}
                  </span>
                  <div className="border border-fd-border bg-fd-card p-1.5 text-fd-muted-foreground transition-colors group-hover:text-fd-primary">
                    <Icon className="size-3.5" />
                  </div>
                </div>

                <h3 className="text-sm font-semibold text-fd-foreground transition-colors group-hover:text-fd-primary">
                  {stage.name}
                </h3>

                <p className="mt-1.5 text-xs leading-relaxed text-fd-muted-foreground">
                  {stage.description}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-1 border-t border-fd-border pt-3 font-mono text-[10px] text-fd-muted-foreground">
                {stage.tools.map((t) => (
                  <span key={t} className="border border-fd-border bg-fd-card px-1.5 py-0.5">
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          )
        })}
      </section>

      {/* Section Header: Architecture Hubs */}
      <section className="flex flex-col items-start justify-between gap-4 border-b border-fd-border bg-fd-card/40 px-6 py-10 sm:flex-row sm:items-end sm:px-10">
        <div>
          <h2 className="text-2xl font-medium tracking-tight text-fd-foreground sm:text-3xl">
            Explore DevOps Categories
          </h2>
          <p className="mt-1 font-mono text-xs uppercase tracking-[0.08em] text-fd-muted-foreground">
            Architecture Hubs · 8 Disciplines · 35 Tools
          </p>
        </div>
        <p className="max-w-md text-xs text-fd-muted-foreground sm:text-sm">
          Jump directly into any tool cheatsheet or browse by infrastructure pillar.
        </p>
      </section>

      {/* Hairline Grid: 8 Architecture Hubs with direct tool links */}
      <section className="grid-cells cells-4 sm:grid-cols-2 xl:grid-cols-4 border-b border-fd-border">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon
          return (
            <div
              key={cat.slug}
              className="group relative flex flex-col justify-between bg-fd-background p-6 transition-colors hover:bg-fd-card/50 sm:p-8"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="border border-fd-border bg-fd-card p-2 text-fd-primary">
                      <Icon className="size-4" />
                    </div>
                    <span className="font-mono text-[10px] text-fd-muted-foreground">
                      {cat.code}
                    </span>
                  </div>
                  <span className="border border-fd-border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-fd-muted-foreground">
                    {cat.tools.length} TOOLS
                  </span>
                </div>

                <Link href={cat.link} className="inline-flex items-center gap-1.5">
                  <h3 className="text-base font-semibold text-fd-foreground transition-colors hover:text-fd-primary">
                    {cat.title}
                  </h3>
                  <ArrowRight className="size-3.5 text-fd-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-fd-primary" />
                </Link>

                <p className="mt-2 text-xs leading-relaxed text-fd-muted-foreground">
                  {cat.description}
                </p>
              </div>

              <div className="mt-6 border-t border-fd-border pt-4">
                <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                  {cat.tools.map((tool) => (
                    <Link
                      key={tool.href}
                      href={tool.href}
                      className="border border-fd-border bg-fd-card px-1.5 py-0.5 text-fd-muted-foreground transition-colors hover:border-fd-primary/60 hover:bg-fd-accent hover:text-fd-foreground"
                    >
                      {tool.name}
                    </Link>
                  ))}
                </div>
              </div>

              <CellMark />
            </div>
          )
        })}
      </section>

      {/* Section Header: Incident Quick-Commands */}
      <section className="flex flex-col items-start justify-between gap-4 border-b border-fd-border bg-fd-card/40 px-6 py-10 sm:flex-row sm:items-end sm:px-10">
        <div>
          <h2 className="text-2xl font-medium tracking-tight text-fd-foreground sm:text-3xl">
            Battle-Tested Incident Commands
          </h2>
          <p className="mt-1 font-mono text-xs uppercase tracking-[0.08em] text-fd-muted-foreground">
            Emergency Runbooks · Frequent Production Triage
          </p>
        </div>
        <p className="max-w-md text-xs text-fd-muted-foreground sm:text-sm">
          Instant copy-paste snippets for live triage, cluster recovery, and disk reclamation when
          production needs immediate action.
        </p>
      </section>

      {/* Incident Quick-Commands Component */}
      <section className="border-b border-fd-border p-6 sm:p-10">
        <IncidentQuickCommands />
      </section>

      {/* Section Header: Engineering Standard */}
      <section className="flex flex-col items-start justify-between gap-4 border-b border-fd-border bg-fd-card/40 px-6 py-10 sm:flex-row sm:items-end sm:px-10">
        <div>
          <h2 className="text-2xl font-medium tracking-tight text-fd-foreground sm:text-3xl">
            Built for High-Velocity Teams
          </h2>
          <p className="mt-1 font-mono text-xs uppercase tracking-[0.08em] text-fd-muted-foreground">
            Engineering Specification · Standards
          </p>
        </div>
        <p className="max-w-md text-xs text-fd-muted-foreground sm:text-sm">
          Designed around real incident response and daily operations: instant recall, clean syntax,
          and zero fluff.
        </p>
      </section>

      {/* Hairline Grid: Core Features */}
      <section className="grid-cells cells-4 sm:grid-cols-2 xl:grid-cols-4 border-b border-fd-border">
        {FEATURES.map((feat) => {
          const Icon = feat.icon
          return (
            <div key={feat.title} className="relative bg-fd-background p-6 sm:p-8">
              <div className="inline-flex border border-fd-border bg-fd-card p-2 text-fd-primary">
                <Icon className="size-4" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-fd-foreground">{feat.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-fd-muted-foreground">
                {feat.description}
              </p>
              <div className="mt-6 border-t border-fd-border pt-3 font-mono text-[11px] text-fd-primary">
                {feat.detail}
              </div>
              <CellMark />
            </div>
          )
        })}
      </section>

      {/* Bottom Blueprint Callout Banner */}
      <section className="border-b border-fd-border bg-fd-card/60 px-6 py-16 text-center sm:px-10 sm:py-20">
        <div className="mx-auto max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-fd-primary">
            <Zap className="size-3.5" />
            <span>Open Source &amp; Community Powered</span>
          </div>

          <h2 className="text-3xl font-medium tracking-tight text-fd-foreground sm:text-4xl">
            Accelerate Your Infrastructure Pipeline
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-fd-muted-foreground">
            Bookmark this command center, share it with your engineering team, or contribute new
            syntax templates directly on GitHub.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/docs" className={button('primary')}>
              <span>Explore All Cheatsheets</span>
              <ArrowRight className="ms-2 size-4" />
            </Link>
            <Link href="/contribute" className={button('secondary', 'card')}>
              <span>Contribution Guidelines</span>
            </Link>
            <a
              href={site.githubUrl}
              target="_blank"
              rel="noreferrer"
              className={button('secondary', 'card')}
            >
              <GithubIcon className="me-2 size-4" />
              <span>Star on GitHub</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
