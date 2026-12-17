import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

type Props = Omit<ComponentProps<'button'>, 'aria-label'> & { 'aria-label': string }

export function IconButton({ className, type = 'button', ...props }: Props) {
  return (
    <button
      type={type}
      className={cn(
        'press bg-card text-ink hover:bg-card-2 active:bg-card-2 grid size-11 shrink-0 cursor-pointer place-items-center rounded-full shadow-[inset_0_0_0_1px_var(--line)]',
        className,
      )}
      {...props}
    />
  )
}
