'use client'

import { Check, Copy } from 'lucide-react'
import { useCopyButton } from 'fumadocs-ui/utils/use-copy-button'

export function CliCopyBox({
  command = 'curl -sL https://cheatsheet.prodevopsguytech.com/llms.txt',
  label = 'Agent & CLI Endpoint',
}: {
  command?: string
  label?: string
}) {
  const [copied, onCopy] = useCopyButton(async () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(command)
    }
  })

  return (
    <div className="flex flex-wrap items-center gap-3 border border-fd-border bg-fd-card px-4 py-2.5 font-mono text-xs transition-colors hover:border-fd-primary/40">
      <div className="flex min-w-0 flex-1 items-center gap-2 text-fd-foreground">
        <span className="text-fd-primary font-bold select-none">$</span>
        <span className="truncate font-semibold select-all">{command}</span>
      </div>

      <div className="ms-auto flex shrink-0 items-center gap-3">
        <span className="hidden sm:inline border border-fd-border bg-fd-background px-2 py-0.5 text-[10px] text-fd-muted-foreground uppercase tracking-wider">
          {label}
        </span>
        <button
          type="button"
          onClick={onCopy}
          aria-label={copied ? 'Copied command' : 'Copy command to clipboard'}
          className="pressable flex items-center gap-1.5 border border-fd-border bg-fd-background px-2.5 py-1 text-[11px] text-fd-muted-foreground transition-colors hover:border-fd-primary hover:text-fd-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring cursor-pointer"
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
    </div>
  )
}
