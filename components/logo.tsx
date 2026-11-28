import type { ComponentProps } from 'react'
import { Mark } from '@/components/mark'
import { brand } from '@/lib/mark'

export function Logo({ className, ...props }: Omit<ComponentProps<'svg'>, 'viewBox' | 'fill'>) {
  return <Mark tile={brand.tile} ink={brand.ink} className={className ?? 'size-5'} {...props} />
}
