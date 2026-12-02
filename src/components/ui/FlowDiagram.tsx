import { useReducedMotion } from 'framer-motion'
import { Fragment } from 'react'
import { cn } from '../../lib/utils'

/**
 * Animated architecture diagram built from an ordered list of stages.
 * Horizontal on wide screens, vertical on narrow ones; packets travel along connectors.
 */
export function FlowDiagram({ steps, compact = false, className }: { steps: string[]; compact?: boolean; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <div
      role="img"
      aria-label={`Architecture: ${steps.join(' → ')}`}
      className={cn('flex items-stretch', compact ? 'flex-row flex-wrap gap-y-2' : 'flex-col md:flex-row', className)}
    >
      {steps.map((s, i) => (
        <Fragment key={s + i}>
          <div
            className={cn(
              'relative flex items-center justify-center rounded-lg border text-center font-medium',
              compact ? 'px-2 py-1.5 text-[10.5px]' : 'flex-1 px-3 py-3 text-xs',
              i === 0 || i === steps.length - 1
                ? 'border-accent/50 bg-accent/10 text-fg'
                : 'border-line-strong bg-surface-strong/70 text-fg/90',
            )}
          >
            {s}
          </div>
          {i < steps.length - 1 && (
            <div
              aria-hidden
              className={cn(
                'relative flex shrink-0 items-center justify-center',
                compact ? 'w-4' : 'h-6 w-full md:h-auto md:w-8',
              )}
            >
              <span className={cn('absolute bg-line-strong', compact ? 'h-px w-full' : 'h-full w-px md:h-px md:w-full')} />
              {!reduce && (
                <span
                  className={cn(
                    'absolute h-1.5 w-1.5 rounded-full bg-accent-3 shadow-[0_0_8px_var(--accent-3)]',
                    compact ? 'animate-[packet-x_1.6s_linear_infinite]' : 'animate-[packet-y_1.6s_linear_infinite] md:animate-[packet-x_1.6s_linear_infinite]',
                  )}
                  style={{ animationDelay: `${i * 0.25}s` }}
                />
              )}
            </div>
          )}
        </Fragment>
      ))}
    </div>
  )
}
