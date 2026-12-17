import type { ComponentProps } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

interface Look {
  variant?: 'primary' | 'outline' | 'coral'
  size?: 'md' | 'sm'
}

const variants = {
  primary: 'bg-blue text-white shadow-[0_10px_22px_-12px_rgb(45_108_240/.7)] hover:bg-blue-h active:bg-blue-h',
  outline:
    'bg-card text-ink shadow-[inset_0_0_0_1.5px_var(--line-2)] hover:text-blue hover:shadow-[inset_0_0_0_1.5px_var(--blue)] active:text-blue active:shadow-[inset_0_0_0_1.5px_var(--blue)]',
  coral: 'bg-coral text-white hover:bg-coral-h active:bg-coral-h',
}
const sizes = { md: 'h-13 px-5.5 text-[15.5px]', sm: 'hit h-10 px-4 text-[14px]' }

function look({ variant = 'primary', size = 'md' }: Look) {
  return cn(
    'press inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full font-bold whitespace-nowrap disabled:cursor-default disabled:opacity-50',
    variants[variant],
    sizes[size],
  )
}

export function Button({ variant, size, className, type = 'button', ...props }: ComponentProps<'button'> & Look) {
  return <button type={type} className={cn(look({ variant, size }), className)} {...props} />
}

/** Looks like a Button, goes somewhere. */
export function ButtonLink({ variant, size, className, ...props }: ComponentProps<typeof Link> & Look) {
  return <Link className={cn(look({ variant, size }), className)} {...props} />
}
