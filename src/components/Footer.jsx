import { content } from '../content'

export default function Footer() {
  return (
    <footer className="bg-ink text-gallery">
      <div className="page">
        <div className="flex items-center justify-between gap-4 border-t border-white/15 py-6 text-[14px] text-gallery/50">
          <p>© {new Date().getFullYear()} Maxim Krynyckyj</p>
          <a href={content.links.lab} className="link-draw hover:text-gallery">
            Hardware ↗
          </a>
        </div>
      </div>
    </footer>
  )
}
