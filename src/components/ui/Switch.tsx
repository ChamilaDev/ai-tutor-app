import { cn } from '@/lib/utils'

interface Props {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}

export function Switch({ label, checked, onChange }: Props) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        'hit h-8 w-13 shrink-0 cursor-pointer rounded-full p-[3px] transition-colors',
        checked ? 'bg-blue hover:bg-blue-h active:bg-blue-h' : 'bg-line-2 hover:bg-tx-4 active:bg-tx-4',
      )}
    >
      <span
        className={cn(
          'ease-pa block size-[26px] rounded-full bg-white shadow-[0_1px_3px_rgb(30_50_90/.25)] transition-transform duration-250',
          checked && 'translate-x-5',
        )}
      />
    </button>
  )
}
