'use client'

import { Children, isValidElement, useState, type ReactElement, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/utils'

type ItemProps = { tags: string[]; children: ReactNode }

export function FilterItem({ children }: ItemProps) {
  return <>{children}</>
}

export function FilterableGrid({ filters, children, label }: { filters: string[]; children: ReactNode; label: string }) {
  const [active, setActive] = useState('All')
  const reduce = useReducedMotion()
  const items = Children.toArray(children).filter(isValidElement) as ReactElement<ItemProps>[]
  const visible = items.filter((item) => active === 'All' || item.props.tags.includes(active))

  return (
    <div className="flex flex-col gap-8">
      <div role="group" aria-label={label} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0">
        {['All', ...filters].map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={active === f}
            onClick={() => setActive(f)}
            className={cn(
              'shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors',
              active === f
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card text-foreground hover:border-primary hover:text-primary',
            )}
          >
            {f}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {visible.length} products shown
      </p>
      <motion.ul layout={!reduce} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((item) => (
            <motion.li
              key={item.key}
              layout={!reduce}
              initial={false}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3 }}
            >
              {item.props.children}
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  )
}
