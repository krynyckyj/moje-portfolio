import { content } from '../content'

export default function Footer() {
  return (
    <footer className="bg-ink text-gallery">
      <div className="page">
        <div className="flex items-center justify-between gap-4 border-t border-white/15 py-6 text-[14px] text-gallery/50">
          <p>© {new Date().getFullYear()} Maxim Krynyckyj</p>
          <a href={content.links.lab} className="link-draw inline-flex items-center gap-1 py-3 [--ul-gap:12px] hover:text-gallery">
            Hardware
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}
