import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

/** Pass `selected` for choices you can turn on and off; leave it out for plain action chips. */
export function Chip({ selected, className, type = 'button', ...props }: ComponentProps<'button'> & { selected?: boolean }) {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={cn(
        'press hit inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-4 text-[14.5px] font-semibold whitespace-nowrap',
        selected
          ? 'bg-blue-soft text-blue-h shadow-[inset_0_0_0_1.5px_var(--blue)]'
          : 'bg-card text-ink active:bg-soft shadow-[inset_0_0_0_1.5px_var(--line)] hover:shadow-[inset_0_0_0_1.5px_var(--line-2)]',
        className,
      )}
      {...props}
    />
  )
}
