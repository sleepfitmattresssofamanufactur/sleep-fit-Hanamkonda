import { cn } from '@/lib/utils'

type Variant = 'primary' | 'gold' | 'outline' | 'ghost-light' | 'whatsapp'
type Size = 'sm' | 'md' | 'lg'

const variants: Record<Variant, string> = {
  primary: 'bg-primary text-primary-foreground hover:bg-deep',
  gold: 'bg-gold text-deep hover:bg-ivory',
  outline: 'border border-foreground/20 text-foreground hover:border-primary hover:text-primary bg-transparent',
  'ghost-light': 'border border-ivory/40 text-ivory hover:bg-ivory hover:text-deep bg-transparent',
  whatsapp: 'bg-primary text-primary-foreground hover:bg-deep',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-7 text-base',
}

export function buttonStyles(variant: Variant = 'primary', size: Size = 'md', className?: string) {
  return cn(
    'group/btn inline-flex items-center justify-center gap-2 rounded-full font-heading font-semibold tracking-wide transition-all duration-300 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
    variants[variant],
    sizes[size],
    className,
  )
}
