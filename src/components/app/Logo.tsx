/** The Parley speech bubble and wordmark. */
export function Logo() {
  return (
    <span className="inline-flex items-center gap-2">
      <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
        <path
          d="M4 7a5 5 0 0 1 5-5h12a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5h-8l-6 5v-5.3A5 5 0 0 1 4 15z"
          className="fill-blue"
        />
        <path d="M11 9.5h8 M11 13.5h5" className="stroke-sun" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
      <b className="display text-[22px] font-extrabold">parley</b>
    </span>
  )
}
