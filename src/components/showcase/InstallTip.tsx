import { Smartphone } from 'lucide-react'

export function InstallTip() {
  return (
    <section aria-labelledby="install-tip" className="flex items-start gap-3.5">
      <span className="bg-sun-soft text-sun-ink grid size-10 shrink-0 place-items-center rounded-full">
        <Smartphone size={20} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <div className="text-[14px]">
        <h2 id="install-tip" className="font-bold">
          Keep it on your home screen
        </h2>
        <p className="text-tx-2">
          On iPhone, open it in Safari, tap Share, then <b>Add to Home Screen</b>. On Android, open the Chrome menu and tap{' '}
          <b>Add to Home screen</b>. It then opens full screen, like any other app.
        </p>
      </div>
    </section>
  )
}
