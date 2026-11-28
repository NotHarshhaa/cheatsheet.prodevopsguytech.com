'use client'

import { useState, type ComponentProps } from 'react'
import { ExternalLink, ImageOff } from 'lucide-react'

/**
 * Renders external cheatsheet reference diagrams in a blueprint frame with a graceful fallback
 * when a remote host blocks hotlinking or fails to respond.
 */
export function DocsImage({ className, alt, src, ...props }: ComponentProps<'img'>) {
  const [failed, setFailed] = useState(false)
  const cleanAlt = alt && alt !== 'text' ? alt : ''

  if (failed) {
    return (
      <figure className="not-prose my-5 flex items-center justify-between gap-3 border border-dashed border-fd-border bg-fd-card px-4 py-3 font-mono text-xs text-fd-muted-foreground">
        <span className="flex items-center gap-2">
          <ImageOff className="size-3.5 shrink-0 text-fd-primary" />
          <span>{cleanAlt ? `${cleanAlt} diagram could not be loaded.` : 'Reference diagram could not be loaded.'}</span>
        </span>
        {typeof src === 'string' && src ? (
          <a
            href={src}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-1 text-fd-foreground underline decoration-fd-border underline-offset-4 hover:decoration-fd-primary"
          >
            <span>Open source</span>
            <ExternalLink className="size-3" />
          </a>
        ) : null}
      </figure>
    )
  }

  return (
    <figure className="not-prose my-5 border border-fd-border bg-fd-card p-1.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        {...props}
        src={src}
        alt={cleanAlt || 'DevOps architecture reference diagram'}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`h-auto w-full max-w-full rounded-none object-contain ${className ?? ''}`}
      />
      {cleanAlt ? (
        <figcaption className="border-t border-fd-border px-2.5 py-1.5 font-mono text-[11px] text-fd-muted-foreground">
          {cleanAlt}
        </figcaption>
      ) : null}
    </figure>
  )
}
