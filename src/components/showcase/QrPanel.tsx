import { useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { Button } from '@/components/ui/Button'

const COPIED_MS = 2000

/** QR code and link that open the app on a phone. */
export function QrPanel() {
  const url = `${window.location.origin}/app`
  const [result, setResult] = useState<'copied' | 'failed' | null>(null)
  useEffect(() => {
    if (result !== 'copied') return
    const timer = setTimeout(() => setResult(null), COPIED_MS)
    return () => clearTimeout(timer)
  }, [result])

  const copy = async () => {
    try {
      // Missing on plain http, such as the dev server opened over Wi-Fi
      await navigator.clipboard.writeText(url)
      setResult('copied')
    } catch {
      setResult('failed')
    }
  }
  const Icon = result === 'copied' ? Check : Copy

  return (
    <section aria-label="Open it on your phone" className="bg-blue-soft flex flex-wrap items-center gap-x-6 gap-y-5 rounded-[28px] p-6">
      <QRCodeSVG
        value={url}
        size={168}
        level="M"
        fgColor="#26324a"
        bgColor="transparent"
        title={`QR code for ${url}`}
        className="shrink-0"
      />
      <div className="flex min-w-[200px] flex-1 flex-col items-start gap-3">
        <p className="text-[17px] leading-[1.35] font-bold">Scan to open it on your phone. No install needed.</p>
        <p className="text-tx-2 text-[13.5px] break-all select-all">{url}</p>
        <Button variant="outline" size="sm" onClick={() => void copy()}>
          <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
          {result === 'copied' ? 'Link copied' : 'Copy link'}
        </Button>
        <p role="status" className={result === 'failed' ? 'text-tx-2 text-[13.5px]' : 'sr-only'}>
          {result === 'copied' && 'Link copied'}
          {result === 'failed' && 'Copying isn’t allowed here. Select the link above instead.'}
        </p>
      </div>
    </section>
  )
}
