'use client'

import { Search } from 'lucide-react'
import { useSearchContext } from 'fumadocs-ui/contexts/search'

export function SearchTrigger({ className }: { className?: string }) {
  const { setOpenSearch } = useSearchContext()

  return (
    <button
      type="button"
      onClick={() => setOpenSearch(true)}
      className={`pressable inline-flex h-11 items-center gap-3 border border-fd-border bg-fd-card px-4 font-mono text-xs text-fd-muted-foreground transition-colors hover:border-fd-primary/60 hover:text-fd-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring cursor-pointer ${className ?? ''}`}
    >
      <Search className="size-3.5 text-fd-primary" />
      <span>Search 35+ tools &amp; commands...</span>
      <kbd className="ms-2 border border-fd-border bg-fd-background px-1.5 py-0.5 text-[10px] text-fd-foreground">
        ⌘K
      </kbd>
    </button>
  )
}
