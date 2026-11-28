import { ogImage } from '@/lib/og'
import { site } from '@/lib/site'

export const dynamic = 'force-static'

export function GET() {
  return ogImage({
    title: 'Production DevOps Command Cheatsheets',
    description: site.description,
  })
}
