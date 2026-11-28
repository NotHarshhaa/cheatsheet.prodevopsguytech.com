'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Copy, Check, ArrowUpRight } from 'lucide-react'
import { useCopyButton } from 'fumadocs-ui/utils/use-copy-button'

interface IncidentCommand {
  tool: string
  title: string
  command: string
  description: string
  tag: string
  href: string
}

const COMMANDS: IncidentCommand[] = [
  {
    tool: 'Kubernetes',
    title: 'Identify Crashing Pods',
    command: 'kubectl get pods -A --field-selector=status.phase!=Running',
    description: 'Filter across all namespaces to pinpoint CrashLoopBackOff and Pending pods.',
    tag: 'TRIAGE',
    href: '/docs/containerization/kubernetes',
  },
  {
    tool: 'Docker',
    title: 'Emergency Disk Reclamation',
    command: 'docker system prune -a --volumes -f',
    description: 'Remove stopped containers, unused networks, dangling images, and build cache.',
    tag: 'CLEANUP',
    href: '/docs/containerization/docker',
  },
  {
    tool: 'Terraform',
    title: 'Force Release State Lock',
    command: 'terraform force-unlock <LOCK_ID>',
    description: 'Override a stuck DynamoDB or remote state lock after an interrupted pipeline.',
    tag: 'STATE',
    href: '/docs/infrastructure-management/terraform',
  },
  {
    tool: 'Prometheus',
    title: 'Pod CPU Throttling Rate',
    command: 'sum(increase(container_cpu_cfs_throttled_periods_total[5m])) by (pod)',
    description: 'Calculate throttling frequency across Kubernetes pods to tune CPU limits.',
    tag: 'PROMQL',
    href: '/docs/monitoring/prometheus',
  },
  {
    tool: 'Vault',
    title: 'Revoke Compromised Token Lease',
    command: 'vault lease revoke -prefix <PATH_PREFIX>',
    description: 'Immediately revoke all dynamic secrets and active leases under a secrets path.',
    tag: 'SECURITY',
    href: '/docs/security/hashicorp-vault',
  },
  {
    tool: 'Git',
    title: 'Recover Lost Commit Reflog',
    command: 'git reflog --date=relative && git reset --hard HEAD@{1}',
    description: 'Inspect recent HEAD movements and restore a branch after an accidental reset.',
    tag: 'RECOVERY',
    href: '/docs/version-control/github',
  },
]

const TOOLS = ['All', ...Array.from(new Set(COMMANDS.map((c) => c.tool)))]

function CommandCard({ item }: { item: IncidentCommand }) {
  const [copied, onCopy] = useCopyButton(async () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(item.command)
    }
  })

  return (
    <div className="group flex flex-col justify-between bg-fd-background p-5 sm:p-6 transition-colors hover:bg-fd-card/60">
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="border border-fd-border bg-fd-card px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-fd-primary">
            {item.tool} // {item.tag}
          </span>
          <button
            type="button"
            onClick={onCopy}
            aria-label={copied ? `Copied ${item.title}` : `Copy ${item.title}`}
            className="pressable flex items-center gap-1 border border-fd-border bg-fd-card px-2 py-0.5 font-mono text-[10px] text-fd-muted-foreground transition-colors hover:border-fd-primary hover:text-fd-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="size-3 text-emerald-500" />
                <span className="text-emerald-500 uppercase font-semibold">Copied</span>
              </>
            ) : (
              <>
                <Copy className="size-3" />
                <span className="uppercase">Copy</span>
              </>
            )}
          </button>
        </div>

        <h3 className="font-mono text-sm font-semibold text-fd-foreground">{item.title}</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-fd-muted-foreground">
          {item.description}
        </p>
      </div>

      <div className="mt-4 space-y-2.5">
        <div className="overflow-x-auto border border-fd-border bg-fd-card px-3 py-2 font-mono text-xs text-fd-foreground">
          <code className="whitespace-nowrap">
            <span className="me-1.5 font-bold text-fd-primary select-none">$</span>
            {item.command}
          </code>
        </div>
        <div className="flex justify-end">
          <Link
            href={item.href}
            className="inline-flex items-center gap-1 font-mono text-[11px] text-fd-muted-foreground transition-colors hover:text-fd-primary"
          >
            <span>Full {item.tool} runbook</span>
            <ArrowUpRight className="size-3" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export function IncidentQuickCommands() {
  const [selectedTool, setSelectedTool] = useState('All')
  const visible =
    selectedTool === 'All' ? COMMANDS : COMMANDS.filter((c) => c.tool === selectedTool)

  return (
    <div className="space-y-4">
      <div
        role="tablist"
        aria-label="Filter incident commands by tool"
        className="flex flex-wrap items-center gap-1.5"
      >
        {TOOLS.map((tool) => {
          const active = selectedTool === tool
          return (
            <button
              key={tool}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedTool(tool)}
              className={`border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring cursor-pointer ${
                active
                  ? 'border-fd-primary bg-fd-primary text-fd-primary-foreground font-semibold'
                  : 'border-fd-border bg-fd-card text-fd-muted-foreground hover:border-fd-primary/50 hover:text-fd-foreground'
              }`}
            >
              {tool}
            </button>
          )
        })}
      </div>

      <div className="grid-cells grid-cols-1 md:grid-cols-2">
        {visible.map((item) => (
          <CommandCard key={item.title} item={item} />
        ))}
      </div>
    </div>
  )
}
