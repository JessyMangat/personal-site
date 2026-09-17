import { NAME_REST_COLOR, PROJECTS_HEADING, SUBTITLE_REST_COLOR } from '../constants'
import { PROJECTS } from '../data/projects'
import { litTextStyle } from '../utils/litText'
import { labelFromUrl } from '../utils/url'

const FIRST_TEXT_REF = 4

interface ProjectsSectionProps {
  setTextRef: (index: number) => (el: HTMLElement | null) => void
}

export function ProjectsSection({ setTextRef }: ProjectsSectionProps) {
  return (
    <section className="rise-in pointer-events-auto mt-12 w-full max-w-md [animation-delay:260ms] xl:mt-14">
      <h2
        ref={setTextRef(FIRST_TEXT_REF)}
        style={litTextStyle(SUBTITLE_REST_COLOR)}
        className="font-mono text-xs tracking-widest uppercase"
      >
        {PROJECTS_HEADING}
      </h2>

      <ul className="mt-4 flex flex-col gap-3">
        {PROJECTS.map(({ name, description, url }, index) => (
          <li key={url}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block cursor-pointer rounded-2xl border border-fg/10 bg-bg/60 px-5 py-4 text-left backdrop-blur-md transition-colors hover:border-fg/25"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                <span
                  ref={setTextRef(FIRST_TEXT_REF + 1 + index)}
                  style={litTextStyle(NAME_REST_COLOR)}
                  className="font-display text-lg font-bold"
                >
                  {name}
                </span>
                <span className="font-mono text-xs text-fg/40 transition-colors group-hover:text-fg/70">
                  {labelFromUrl(url)} ↗
                </span>
              </div>
              <p className="mt-1 text-sm text-pretty text-fg/60">{description}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
