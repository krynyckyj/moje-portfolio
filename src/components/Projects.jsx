import { Fragment, useRef } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { content } from '../content'
import { gsap, useGSAP, EASE_OUT, FINE } from '../lib/gsap'
import { useKernedLetters } from '../lib/kern'

// Work as a list of big names, set like the hero wordmark. The one playful bit:
// on hover a name rolls letter by letter (the site's button motion, at display
// size) and mint letters come up from below. Projects with a screenshot float
// it beside the cursor; touch screens show it inline instead.
export default function Projects() {
  const { lang } = useLanguage()
  const t = content.projects
  const root = useRef(null)
  const preview = useRef(null)

  // Names are split into letters for the roll, which drops the font's kerning.
  useKernedLetters(root)

  useGSAP(
    () => {
      gsap.matchMedia().add(FINE, () => {
        const card = preview.current
        const mask = card.querySelector('[data-mask]')
        const img = card.querySelector('img')
        const OFFSET_X = 24
        const OFFSET_Y = -60
        const toX = gsap.quickTo(card, 'x', { duration: 0.55, ease: EASE_OUT })
        const toY = gsap.quickTo(card, 'y', { duration: 0.55, ease: EASE_OUT })
        // Tilt follows how fast the pointer moves sideways, then settles.
        const toRot = gsap.quickTo(card, 'rotation', { duration: 0.7, ease: 'power3.out' })
        let lastX = 0
        let settle
        const cleanups = []

        // Warm the cache so the first hover never shows an empty frame.
        root.current.querySelectorAll('[data-row]').forEach((row) => {
          if (row.dataset.image) new Image().src = row.dataset.image
        })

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

          const enter = (e) => {
            roll.timeScale(1).play()
            if (!src) return
            img.src = src
            lastX = e.clientX
            gsap.killTweensOf([mask, img])
            gsap.set(card, { x: e.clientX + OFFSET_X, y: e.clientY + OFFSET_Y, autoAlpha: 1 })
            // Wipe up from the bottom while the shot settles from a slight zoom.
            gsap.fromTo(mask, { clipPath: 'inset(100% 0% 0% 0% round 6px)' }, { clipPath: 'inset(0% 0% 0% 0% round 6px)', duration: 0.6, ease: 'expo.out' })
            gsap.fromTo(img, { scale: 1.25, yPercent: 8 }, { scale: 1, yPercent: 0, duration: 0.9, ease: 'expo.out' })
          }
          const move = (e) => {
            if (!src) return
            toX(e.clientX + OFFSET_X)
            toY(e.clientY + OFFSET_Y)
            toRot(gsap.utils.clamp(-10, 10, (e.clientX - lastX) * 0.6))
            lastX = e.clientX
            clearTimeout(settle)
            settle = setTimeout(() => toRot(0), 90)
          }
          const leave = () => {
            roll.timeScale(1.4).reverse()
            if (!src) return
            gsap.to(mask, {
              clipPath: 'inset(0% 0% 100% 0% round 6px)',
              duration: 0.35,
              ease: 'power3.in',
              onComplete: () => gsap.set(card, { autoAlpha: 0 }),
            })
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
        return () => {
          clearTimeout(settle)
          cleanups.forEach((fn) => fn())
        }
      })
    },
    { scope: root, dependencies: [lang], revertOnUpdate: true },
  )

  // Letters grouped by word, so a long name wraps between words, never inside one.
  const letters = (text) =>
    text.split(' ').map((word, w) => (
      <Fragment key={w}>
        {w > 0 && (
          <span data-ch className="inline-block whitespace-pre">
            {' '}
          </span>
        )}
        <span className="inline-block whitespace-nowrap">
          {[...word].map((c, i) => (
            <span key={i} data-ch className="inline-block">
              {c}
            </span>
          ))}
        </span>
      </Fragment>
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
              data-image={p.image?.[lang]}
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
                  src={p.image[lang]}
                  alt=""
                  width={800}
                  height={500}
                  loading="lazy"
                  decoding="async"
                  className="touch-only mt-6 w-full max-w-[300px] -rotate-1 rounded-[6px] shadow-[0_12px_32px_rgba(0,0,0,0.5)] ring-1 ring-white/10"
                />
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Floating preview for mouse users; GSAP positions and reveals it, it never takes clicks. */}
      <div ref={preview} aria-hidden="true" className="pointer-events-none invisible fixed left-0 top-0 z-40 w-[clamp(200px,17vw,250px)]">
        <div data-mask className="overflow-hidden rounded-[6px] shadow-[0_14px_36px_rgba(0,0,0,0.6)] ring-1 ring-white/15" style={{ clipPath: 'inset(100% 0% 0% 0% round 6px)' }}>
          <img src={t.items[0].image[lang]} alt="" width={800} height={500} className="block w-full origin-bottom" />
        </div>
      </div>
    </section>
  )
}
