import { useLanguage } from '../context/LanguageContext'
import { content } from '../content'
import SplitReveal from './SplitReveal'
import Button from './Button'

// Opens the dark half of the page (work + contact).
// Each project: optional screenshot, then name + year, one line, what I did, link.
export default function Projects() {
  const { lang } = useLanguage()
  const t = content.projects

  return (
    <section id="projekty" aria-labelledby="projekty-title" className="bg-ink text-gallery">
      <div className="page section-y">
        <SplitReveal key={lang} as="h2" id="projekty-title" scroll className="h-section mb-8 sm:mb-16">
          {t.heading[lang]}
        </SplitReveal>

        <div className="flex flex-col gap-16 sm:gap-24">
          {t.items.map((project, i) => {
            const id = `projekt-${i}`
            return (
              <article key={project.title} aria-labelledby={id}>
                {project.image && (
                  // Duplicate of the button link, so hidden from keyboard and screen readers.
                  <a href={project.href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="group mb-5 block sm:mb-8">
                    <picture className="block aspect-[393/560] overflow-hidden rounded-card bg-white/[0.06] ring-1 ring-white/10 sm:aspect-[16/10]">
                      <source media="(max-width: 639px)" srcSet={project.imageMobile} width={786} height={1704} />
                      <img
                        src={project.image}
                        srcSet={`${project.image.replace('.webp', '-800.webp')} 800w, ${project.image} 1600w`}
                        sizes="(min-width: 1200px) 1088px, calc(100vw - 112px)"
                        width={1600}
                        height={1000}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                      />
                    </picture>
                  </a>
                )}

                <div className="flex items-start justify-between gap-5 sm:gap-8">
                  <div>
                    <h3 id={id} className="flex items-baseline gap-3 font-display text-[24px] font-medium leading-tight sm:text-[28px]">
                      {project.title}
                      <span className="font-body text-[15px] font-normal tabular-nums text-gallery/50">{project.year}</span>
                    </h3>
                    <p className="mt-2 max-w-[44ch] text-[16px] leading-relaxed text-gallery/75 sm:text-[18px]">{project.desc[lang]}</p>
                    <p className="mt-2 text-[14px] text-gallery/50">
                      {project.role[lang]}
                      {project.quietLink && (
                        <>
                          {' · '}
                          <a href={project.href} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-gallery/70 underline decoration-white/30 underline-offset-[0.2em] transition-colors duration-150 hover:text-gallery hover:decoration-gallery">
                            {project.quietLink}
                          </a>
                        </>
                      )}
                    </p>
                  </div>
                  {!project.quietLink && (
                    <Button
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t.visitLabel[lang].replace('{name}', project.title)}
                      variant="inverse"
                      className="shrink-0 whitespace-nowrap px-4 text-[15px] sm:px-5 sm:text-[17px]"
                    >
                      {t.visit[lang]}
                    </Button>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
