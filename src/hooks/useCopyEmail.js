import { useState } from 'react'
import { content } from '../content'

// Copies the portfolio email and reports success or failure so the UI can
// confirm the result. Falls back when the Clipboard API is unavailable or denied.
export function useCopyEmail({ resetMs = 2000, onStatus, onReset } = {}) {
  const [status, setStatus] = useState('idle')

  const flag = (next) => {
    setStatus(next)
    onStatus?.(next)
    setTimeout(() => {
      setStatus('idle')
      onReset?.()
    }, resetMs)
  }

  const copy = async () => {
    const email = content.links.emailAddress

    const legacyCopy = () => {
      const ta = document.createElement('textarea')
      ta.value = email
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.focus()
      ta.select()
      try {
        return document.execCommand('copy')
      } finally {
        ta.remove()
      }
    }

    let succeeded = false
    try {
      if (navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(email)
          succeeded = true
        } catch {
          succeeded = legacyCopy()
        }
      } else {
        succeeded = legacyCopy()
      }
    } catch (error) {
      console.error('Unable to copy email address:', error)
    }

    flag(succeeded ? 'copied' : 'error')
  }

  return { status, copy }
}
