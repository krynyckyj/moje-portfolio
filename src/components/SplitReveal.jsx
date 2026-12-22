import { useRef } from 'react'
import { gsap, SplitText, useGSAP, EASE_REVEAL, FULL } from '../lib/gsap'
import { kernPieces } from '../lib/kern'

// Text that reveals once, piece by piece, from a soft blur. `by` picks chars or
// words; `scroll` waits until the element enters the viewport instead of load.
// The split is reverted when done, so React owns plain text again. Callers key
// this component by its text, so a language switch remounts it cleanly.
export default function SplitReveal({ as: Tag = 'div', by = 'words', scroll = false, delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(FULL, (context) => {
        const el = ref.current
        let split
        let started = false
        // Held hidden until its font is in (at most 1s): text that starts moving
        // in the fallback font would jump when the real one swaps in.
        gsap.set(el, { autoAlpha: 0 })
        // A named context method runs later yet stays tracked, so cleanup reverts it.
        context.add('start', () => {
          if (started) return
          started = true
          gsap.set(el, { autoAlpha: 1 })
          // autoSplit still re-splits on resize and on a late font, handing the
          // running tween over, so glyph metrics are always the real ones.
          split = SplitText.create(el, {
            type: by,
            autoSplit: true,
            onSplit: (self) => {
              kernPieces(self[by])
              return gsap.from(self[by], {
                yPercent: by === 'chars' ? 30 : 50,
                opacity: 0,
                filter: 'blur(6px)',
                duration: by === 'chars' ? 0.8 : 0.7,
                stagger: by === 'chars' ? 0.03 : 0.025,
                ease: EASE_REVEAL,
                delay,
                scrollTrigger: scroll ? { trigger: el, start: 'top 85%', once: true } : undefined,
                onComplete: () => self.revert(),
              })
            },
          })
        })
        const s = getComputedStyle(el)
        const start = () => context.start()
        // Started on the fallback font? Re-split the moment the real one swaps in;
        // autoSplit's own re-split only follows a beat later.
        const fontIn = () => (split ? split.split() : start())
        document.fonts.load(`${s.fontWeight} 1em ${s.fontFamily}`, el.textContent).then(fontIn, start)
        const timer = setTimeout(start, 1000)
        return () => {
          started = true
          clearTimeout(timer)
          split?.revert()
        }
      })
    },
    { scope: ref },
  )

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  )
}
