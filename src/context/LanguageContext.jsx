import { createContext, useContext, useEffect, useState } from 'react'

const LanguageContext = createContext({
  lang: 'cs',
  setLang: () => {},
})

// Order: the visitor's own pick > country from IP > browser language.
// The pick lives in a cookie on .krynyckyj.dev, so the lab subdomain shares it.
// (Same logic in lab.krynyckyj.dev's lang.js; keep them in step.)
const COOKIE = 'kry-lang'
const LEGACY_KEY = 'kry-lang' // older localStorage key
const isLang = (v) => v === 'cs' || v === 'en'

function readChoice() {
  const m = document.cookie.match(/(?:^|; )kry-lang=(cs|en)/)
  if (m) return m[1]
  try {
    const old = localStorage.getItem(LEGACY_KEY)
    if (isLang(old)) return old
  } catch {
    /* ignore */
  }
  return null
}

function saveChoice(code) {
  const domain = location.hostname.endsWith('krynyckyj.dev') ? '; domain=krynyckyj.dev' : ''
  document.cookie = `${COOKIE}=${code}; path=/; max-age=31536000; SameSite=Lax${domain}`
}

const fromBrowser = () => {
  const prefs = navigator.languages?.length ? navigator.languages : [navigator.language || '']
  return prefs.some((l) => /^(cs|sk)\b/i.test(l)) ? 'cs' : 'en'
}

// Cloudflare (which fronts the site) answers /cdn-cgi/trace with the visitor's
// country. First-party, so no IP goes to a third party. Missing in dev: fine.
async function fromIp() {
  const res = await fetch('/cdn-cgi/trace', { cache: 'no-store' })
  if (!res.ok) throw new Error('no trace')
  const loc = (await res.text()).match(/^loc=([A-Z]{2})$/m)?.[1]
  if (!loc) throw new Error('no loc')
  return loc === 'CZ' || loc === 'SK' ? 'cs' : 'en'
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => (typeof window === 'undefined' ? 'cs' : readChoice() || fromBrowser()))

  // No explicit pick yet: let the country decide (usually matches the browser).
  useEffect(() => {
    if (readChoice()) return
    let live = true
    fromIp()
      .then((code) => live && !readChoice() && setLangState(code))
      .catch(() => {})
    return () => {
      live = false
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = (code) => {
    setLangState(code)
    saveChoice(code)
  }

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  return useContext(LanguageContext)
}
