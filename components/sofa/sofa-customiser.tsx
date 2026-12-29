'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import { whatsappUrl } from '@/lib/site'
import { buttonStyles } from '@/lib/styles'
import { cn } from '@/lib/utils'
import { trackWhatsAppClick } from '@/components/site/whatsapp-link'
import { WhatsAppIcon } from '@/components/site/brand-icons'

const designs = ['L-Shaped', 'U-Shaped', 'Sectional', 'Modern Fabric', 'Luxury / Chesterfield', 'Not sure yet']
const fabrics = ['Velvet', 'Chenille', 'Linen-look', 'Textured weave', 'Leatherette', 'Need advice']
const colours = [
  { name: 'Forest green', swatch: 'bg-primary' },
  { name: 'Antique gold', swatch: 'bg-gold' },
  { name: 'Ivory', swatch: 'bg-ivory' },
  { name: 'Charcoal', swatch: 'bg-deep' },
  { name: 'Other', swatch: 'bg-[conic-gradient(var(--forest),var(--gold),var(--ivory),var(--deep),var(--forest))]' },
]
const seats = ['3 Seater', '5 Seater', '6 Seater', '7+ Seater', 'Custom']

function Options({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string
  options: string[]
  value: string
  onChange: (v: string) => void
}) {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-3 font-heading text-sm font-semibold">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o}
            className={cn(
              'cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-gold',
              value === o ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card hover:border-primary',
            )}
          >
            <input type="radio" name={legend} value={o} checked={value === o} onChange={() => onChange(o)} className="sr-only" />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function SofaCustomiser() {
  const [design, setDesign] = useState(designs[0])
  const [fabric, setFabric] = useState(fabrics[0])
  const [colour, setColour] = useState(colours[0].name)
  const [seat, setSeat] = useState(seats[1])
  const [dims, setDims] = useState('')
  const [notes, setNotes] = useState('')

  const message = [
    'Hi Sleep Fit, I want to customise a sofa. Here are my preferences:',
    `• Design: ${design}`,
    `• Fabric: ${fabric}`,
    `• Colour: ${colour}`,
    `• Seating: ${seat}`,
    dims.trim() && `• Room / wall size: ${dims.trim()}`,
    notes.trim() && `• Notes: ${notes.trim()}`,
    'Please help me with designs, colours and sizes.',
  ]
    .filter(Boolean)
    .join('\n')

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        trackWhatsAppClick('sofa-customiser', design)
        window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer')
      }}
      className="grid gap-8 rounded-3xl bg-card p-6 shadow-[0_1px_0_var(--border)] md:p-10 lg:grid-cols-[1.4fr_1fr]"
    >
      <div className="flex flex-col gap-8">
        <Options legend="1. Choose your sofa design" options={designs} value={design} onChange={setDesign} />
        <Options legend="2. Select your preferred fabric" options={fabrics} value={fabric} onChange={setFabric} />
        <fieldset>
          <legend className="mb-3 font-heading text-sm font-semibold">3. Choose a colour</legend>
          <div className="flex flex-wrap gap-3">
            {colours.map((c) => (
              <label key={c.name} className="flex cursor-pointer flex-col items-center gap-2 text-xs has-[:focus-visible]:[&>span]:outline-2 has-[:focus-visible]:[&>span]:outline-gold">
                <input type="radio" name="colour" value={c.name} checked={colour === c.name} onChange={() => setColour(c.name)} className="sr-only" />
                <span
                  className={cn(
                    'flex size-11 items-center justify-center rounded-full border-2 outline-offset-2 transition-transform',
                    c.swatch,
                    colour === c.name ? 'scale-110 border-deep' : 'border-border',
                  )}
                >
                  {colour === c.name && <Check className={cn('size-4', c.name === 'Ivory' || c.name === 'Antique gold' ? 'text-deep' : 'text-ivory')} aria-hidden />}
                </span>
                {c.name}
              </label>
            ))}
          </div>
        </fieldset>
        <Options legend="4. Select seating" options={seats} value={seat} onChange={setSeat} />
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm font-semibold font-heading">
            5. Room or wall size
            <input
              value={dims}
              onChange={(e) => setDims(e.target.value)}
              maxLength={80}
              placeholder="e.g. 10 ft x 7 ft"
              className="h-11 rounded-xl border border-input bg-background px-4 font-sans text-base font-normal"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold font-heading">
            Anything else?
            <input
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              maxLength={200}
              placeholder="Chaise side, cushions, legs…"
              className="h-11 rounded-xl border border-input bg-background px-4 font-sans text-base font-normal"
            />
          </label>
        </div>
      </div>

      <aside className="flex flex-col gap-5 rounded-2xl bg-deep p-6 text-deep-foreground lg:sticky lg:top-24 lg:self-start">
        <p className="eyebrow text-gold">Your sofa summary</p>
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
          <dt className="text-deep-foreground/70">Design</dt>
          <dd className="font-semibold">{design}</dd>
          <dt className="text-deep-foreground/70">Fabric</dt>
          <dd className="font-semibold">{fabric}</dd>
          <dt className="text-deep-foreground/70">Colour</dt>
          <dd className="font-semibold">{colour}</dd>
          <dt className="text-deep-foreground/70">Seating</dt>
          <dd className="font-semibold">{seat}</dd>
          {dims && (
            <>
              <dt className="text-deep-foreground/70">Size</dt>
              <dd className="font-semibold break-words">{dims}</dd>
            </>
          )}
        </dl>
        <button type="submit" className={buttonStyles('gold', 'lg', 'w-full')}>
          <WhatsAppIcon className="size-5" />
          Send on WhatsApp
        </button>
        <p className="text-xs leading-relaxed text-deep-foreground/70">
          We design your sofa with you in about 30 minutes on WhatsApp. Manufacturing and delivery timelines are shared separately.
        </p>
      </aside>
    </form>
  )
}
