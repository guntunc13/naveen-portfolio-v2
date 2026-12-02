import { getBrandIcon } from '../../lib/techIcons'
import { cn } from '../../lib/utils'

export function TechLogo({ name, className }: { name: string; className?: string }) {
  const icon = getBrandIcon(name)
  if (!icon) {
    return (
      <span aria-hidden className={cn('inline-flex items-center justify-center', className)}>
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-accent to-accent-2" />
      </span>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn('shrink-0', className)} style={{ color: brandColor(icon.hex) }}>
      <path d={icon.path} fill="currentColor" />
    </svg>
  )
}

/** Brand colour, unless it is too dark to read on the dark theme (then use the text colour). */
function brandColor(hex: string) {
  const n = parseInt(hex, 16)
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  return lum < 0.28 ? 'var(--fg)' : `#${hex}`
}
