import { useEffect } from 'react'

// Text split into its own boxes (letters, or words that touch like "stuff" and
// ".") loses the font's kerning across each box edge, so when the split is
// reverted the line snaps a few pixels narrower. This puts that kerning back as
// a margin on each box: measured on a canvas, which kerns pairs like the page
// does, so the split text sits exactly where the plain text will. The margin is
// in em, so it stays right when a fluid font size changes.
let ctx

export function kernPieces(pieces) {
  ctx ??= document.createElement('canvas').getContext('2d')
  for (let i = 0; i < pieces.length - 1; i++) {
    const el = pieces[i]
    // Only pieces that touch: a space between them already breaks the pair.
    const range = document.createRange()
    range.setStartAfter(el)
    range.setEndBefore(pieces[i + 1])
    if (range.toString() !== '') continue
    const a = el.textContent.slice(-1)
    const b = pieces[i + 1].textContent.charAt(0)
    if (!a || !b) continue
    const s = getComputedStyle(el)
    ctx.font = `${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`
    const w = (t) => ctx.measureText(t).width
    const kern = w(a + b) - w(a) - w(b)
    el.style.marginRight = kern ? `${kern / parseFloat(s.fontSize)}em` : ''
  }
}

// For labels split into [data-ch] letters for good (the hover rolls): kern each
// line of letters once the display font is in, and again when `text` changes.
export function useKernedLetters(ref, text) {
  useEffect(() => {
    let live = true
    const first = ref.current.querySelector('[data-ch]')
    if (!first) return
    const s = getComputedStyle(first)
    document.fonts.load(`${s.fontWeight} 1em ${s.fontFamily}`).then(() => {
      if (live) ref.current.querySelectorAll('[data-win] > span').forEach((line) => kernPieces(line.querySelectorAll('[data-ch]')))
    }, () => {})
    return () => {
      live = false
    }
  }, [ref, text])
}
