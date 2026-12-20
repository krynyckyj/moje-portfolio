import { useRef } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { content } from '../content'
import { gsap, useGSAP, EASE_OUT, FINE } from '../lib/gsap'

// Work as a list of big names, set like the hero wordmark. The one playful bit:
// on hover a name rolls letter by letter (the site's button motion, at display
// size) and mint letters come up from below. Projects with a screenshot float
// it beside the cursor; touch screens show it inline instead.
export default function Projects() {
  const { lang } = useLanguage()
  const t = content.projects
  const root = useRef(null)
  const preview = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(FINE, () => {
        const card = preview.current
        const img = card.querySelector('img')
        const moveX = gsap.quickTo(card, 'x', { duration: 0.5, ease: EASE_OUT })
        const moveY = gsap.quickTo(card, 'y', { duration: 0.5, ease: EASE_OUT })
        const cleanups = []

        root.current.querySelectorAll('[data-row]').forEach((row) => {
          const chars = row.querySelectorAll('[data-ch]')
          const win = row.querySelector('[data-win]')
          const roll = gsap.timeline({ paused: true })
          roll.to(chars, {
            y: () => -win.offsetHeight,
            duration: 0.55,
            ease: EASE_OUT,
            stagger: (i) => (i % (chars.length / 2)) * 0.022,
          })
          const src = row.dataset.image

          const follow = (e) => {
            moveX(e.clientX + 28)
            moveY(e.clientY - 80)
          }
          const enter = (e) => {
            roll.timeScale(1).play()
            if (!src) return
            img.src = src
            // First frame: jump to the cursor, then ease from there.
            gsap.set(card, { x: e.clientX + 28, y: e.clientY - 80 })
            gsap.to(card, { autoAlpha: 1, scale: 1, rotate: -3, duration: 0.35, ease: EASE_OUT })
          }
          const move = (e) => src && follow(e)
          const leave = () => {
            roll.timeScale(1.4).reverse()
            if (src) gsap.to(card, { autoAlpha: 0, scale: 0.92, rotate: -6, duration: 0.25, ease: EASE_OUT })
          }
          row.addEventListener('pointerenter', enter)
          row.addEventListener('pointermove', move)
          row.addEventListener('pointerleave', leave)
          cleanups.push(() => {
            row.removeEventListener('pointerenter', enter)
            row.removeEventListener('pointermove', move)
            row.removeEventListener('pointerleave', leave)
          })
        })
        return () => cleanups.forEach((fn) => fn())
      })
    },
    { scope: root, dependencies: [lang], revertOnUpdate: true },
  )

  const letters = (text) =>
    [...text].map((c, i) => (
      <span key={i} data-ch className="inline-block whitespace-pre">
        {c}
      </span>
    ))

  return (
    <section ref={root} id="projekty" aria-labelledby="projekty-title" className="bg-ink text-gallery">
      <div className="page section-y">
        <h2 id="projekty-title" className="sr-only">
          {t.heading[lang]}
        </h2>

        <ul>
          {t.items.map((p) => (
            <li
              key={p.title}
              data-row
              data-image={p.image}
              className="group relative border-t border-white/15 py-8 first:border-t-0 first:pt-0 sm:py-12"
            >
              <div className="flex items-baseline justify-between gap-6">
                <h3 className="min-w-0 font-display text-[clamp(44px,9vw,120px)] font-medium leading-[0.95] tracking-[-0.03em]">
                  {/* Stretched link: the whole row is the hit area, the name is the label. */}
                  <a
                    href={p.href}
                    {...(p.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-gallery active:text-mint"
                  >
                    <span className="sr-only">
                      {p.title}
                      {p.external && ` ${t.newTab[lang]}`}
                    </span>
                    {/* Window padded so diacritics and descenders never clip. */}
                    <span data-win aria-hidden="true" className="relative -my-[0.12em] block overflow-hidden py-[0.12em]">
                      <span className="block transition-colors duration-150 group-focus-within:text-mint motion-reduce:group-hover:text-mint">{letters(p.title)}</span>
                      <span className="absolute inset-x-0 block text-mint" style={{ top: 'calc(100% + 0.12em)' }}>
                        {letters(p.title)}
                      </span>
                    </span>
                  </a>
                </h3>
                <span className="shrink-0 text-[15px] tabular-nums text-gallery/50 sm:text-[17px]">{p.year[lang]}</span>
              </div>

              <p className="mt-4 max-w-[52ch] text-[17px] leading-relaxed text-gallery/80 sm:mt-5 sm:text-[19px]">
                {p.desc[lang]}
                {p.note && <span className="text-gallery/55"> {p.note[lang]}</span>}
              </p>

              {/* No hover on touch screens (or no motion wanted), so the screenshot sits in the row. */}
              {p.image && (
                <img
                  src={p.image}
                  alt=""
                  width={800}
                  height={500}
                  loading="lazy"
                  decoding="async"
                  className="touch-only mt-6 w-full max-w-[520px] -rotate-1 rounded-[6px] shadow-[0_12px_32px_rgba(0,0,0,0.5)] ring-1 ring-white/10"
                />
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Floating preview for mouse users; positioned by GSAP, never takes clicks. */}
      <div
        ref={preview}
        aria-hidden="true"
        className="pointer-events-none invisible fixed left-0 top-0 z-40 w-[clamp(280px,28vw,420px)] scale-[0.92] opacity-0"
      >
        <img src={t.items.find((p) => p.image)?.image} alt="" width={800} height={500} className="w-full rounded-[6px] shadow-[0_16px_40px_rgba(0,0,0,0.55)] ring-1 ring-white/15" />
      </div>
    </section>
  )
}
