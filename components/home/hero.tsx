'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { buttonStyles } from '@/lib/styles'
import { whatsappMessages } from '@/lib/site'
import { WhatsAppLink } from '@/components/site/whatsapp-link'
import { WhatsAppIcon } from '@/components/site/brand-icons'

const particles = [
  { left: '8%', top: '30%', size: 4, dur: '10s', delay: '0s' },
  { left: '22%', top: '62%', size: 3, dur: '12s', delay: '1.5s' },
  { left: '41%', top: '18%', size: 5, dur: '9s', delay: '0.8s' },
  { left: '58%', top: '70%', size: 3, dur: '11s', delay: '2.2s' },
  { left: '72%', top: '28%', size: 4, dur: '13s', delay: '0.4s' },
  { left: '86%', top: '55%', size: 3, dur: '10s', delay: '3s' },
  { left: '64%', top: '12%', size: 2, dur: '8s', delay: '1s' },
  { left: '33%', top: '80%', size: 2, dur: '9s', delay: '2.6s' },
]

const layers = [
  { label: 'Quilted comfort top', className: 'bg-ivory', delay: 0.9 },
  { label: 'Pressure-relief foam', className: 'bg-gold/90', delay: 1.05 },
  { label: 'Support core', className: 'bg-primary', delay: 1.2 },
]

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%'])
  const layersY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -80])

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: false,
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  return (
    <section ref={ref} className="relative isolate -mt-18 flex min-h-svh items-end overflow-hidden bg-deep pt-18 text-ivory">
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-20 scale-110">
        <Image
          src="/images/sleep-fit-premium-bedroom-hero.png"
          alt="Premium upholstered bed with a Sleep Fit mattress in a softly lit bedroom"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--deep)_8%,color-mix(in_oklab,var(--deep)_70%,transparent)_45%,color-mix(in_oklab,var(--deep)_25%,transparent))]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {particles.map((p, i) => (
          <span
            key={i}
            className="particle absolute rounded-full bg-gold"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size, ['--dur' as string]: p.dur, ['--delay' as string]: p.delay }}
          />
        ))}
      </div>

      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 pb-16 md:px-8 md:pb-24 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <div className="flex flex-col gap-6">
          <motion.p {...fade(0.1)} className="eyebrow flex items-center gap-3 text-gold">
            <span className="gold-rule" aria-hidden />
            Hanamkonda · Serving Karimnagar · Mattresses · Beds · Sofas
          </motion.p>
          <motion.h1 {...fade(0.2)} className="text-balance text-5xl font-extrabold leading-[1.02] md:text-7xl">
            Wake Up Better.
            <br />
            <span className="text-gold">Live Better.</span>
          </motion.h1>
          <motion.p {...fade(0.35)} className="max-w-xl text-pretty text-lg leading-relaxed text-ivory/85">
            Discover premium mattresses, beautifully designed beds and customised sofas crafted around your comfort and lifestyle.
          </motion.p>
          <motion.div {...fade(0.5)} className="flex flex-wrap gap-3 pt-2">
            <Link href="#categories" className={buttonStyles('gold', 'lg')}>
              Explore Collections
              <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" />
            </Link>
            <Link href="/sofas#customise" className={buttonStyles('ghost-light', 'lg')}>
              Customise Your Sofa
            </Link>
          </motion.div>
          <motion.div {...fade(0.6)}>
            <WhatsAppLink
              message={whatsappMessages.general}
              placement="hero"
              className="inline-flex items-center gap-2 text-sm font-medium text-ivory/85 underline-offset-4 hover:text-gold hover:underline"
            >
              <WhatsAppIcon className="size-4" />
              Or chat with us on WhatsApp
            </WhatsAppLink>
          </motion.div>
        </div>

        <motion.div style={{ y: layersY }} aria-hidden className="hidden justify-end lg:flex">
          <div className="flex w-80 flex-col gap-2 [perspective:900px]">
            {layers.map((l, i) => (
              <motion.div
                key={l.label}
                initial={reduce ? false : { opacity: 0, rotateX: 55, y: 40 }}
                animate={reduce ? undefined : { opacity: 1, rotateX: 55, y: [0, -6 - i * 3, 0] }}
                transition={{
                  opacity: { duration: 0.8, delay: l.delay },
                  y: { duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: l.delay },
                }}
                style={{ rotateX: 55, transformStyle: 'preserve-3d' }}
                className={`relative flex h-14 items-center justify-center rounded-xl shadow-[0_30px_40px_-20px_rgb(0_0_0/0.6)] ${l.className}`}
              >
                <span className={`font-heading text-[0.65rem] font-semibold tracking-[0.25em] uppercase ${i === 2 ? 'text-ivory' : 'text-deep'}`}>
                  {l.label}
                </span>
              </motion.div>
            ))}
            <p className="mt-6 text-right font-heading text-xs tracking-[0.25em] text-gold uppercase">Every Morning Fresh Morning</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
