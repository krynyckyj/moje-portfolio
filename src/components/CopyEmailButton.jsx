import { useRef } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { content } from '../content'
import { useCopyEmail } from '../hooks/useCopyEmail'
import { gsap, useGSAP, EASE_OUT, FULL } from '../lib/gsap'

// Click-to-copy email. On copy the address slides up out of its line and the
// "copied" label rises in from below; after a moment they swap back.
export default function CopyEmailButton({ className = '', revealClassName = '' }) {
  const { lang } = useLanguage()
  const root = useRef(null)
  const tl = useRef(null)

  useGSAP(
    () => {
      // Full motion slides the two lines; reduced motion just swaps them.
      gsap.matchMedia().add({ full: FULL, reduced: '(prefers-reduced-motion: reduce)' }, ({ conditions }) => {
        const shift = conditions.full ? 100 : 0
        gsap.set('[data-copied]', { yPercent: shift, opacity: 0 })
        tl.current = gsap
          .timeline({ paused: true, defaults: { duration: conditions.full ? 0.45 : 0.01, ease: EASE_OUT } })
          .to('[data-address]', { yPercent: -shift, opacity: 0 })
          .to('[data-copied]', { yPercent: 0, opacity: 1 }, '<0.05')
      })
    },
    { scope: root },
  )

  const { status, copy } = useCopyEmail({
    onStatus: () => tl.current?.timeScale(1).play(),
    onReset: () => tl.current?.timeScale(1.4).reverse(),
  })
  const label = content.contact.copyAction[lang]
  const statusText =
    status === 'copied' ? content.contact.copied[lang] : status === 'error' ? content.contact.copyError[lang] : ''

  return (
    <button
      ref={root}
      type="button"
      onClick={copy}
      title={content.contact.copyHint[lang]}
      aria-label={label}
      className={['relative inline-flex cursor-pointer overflow-hidden', className].join(' ')}
    >
      <span className="sr-only">{label}</span>
      <span data-address aria-hidden="true" className="inline-flex items-center gap-2.5">
        {label}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 opacity-50">
          <rect x="9" y="9" width="12" height="12" rx="2" />
          <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
        </svg>
      </span>
      <span data-copied aria-live="polite" className={['absolute inset-0 flex items-center', revealClassName].join(' ')}>
        {statusText}
      </span>
    </button>
  )
}
