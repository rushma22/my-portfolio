import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { FadeIn } from './FadeIn'
import { LiveProjectButton } from './LiveProjectButton'
import { GITHUB, moreRepos, projects, type Project } from '../data'

function ProjectCard({ project, index, total }: { project: Project; index: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const targetScale = 1 - (total - 1 - index) * 0.03
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale])

  return (
    <div
      ref={ref}
      className="project-stick sticky h-auto min-h-[85vh]"
      style={{ ['--i' as string]: index, zIndex: index + 1 }}
    >
      <motion.article
        style={{ scale, transformOrigin: 'center top' }}
        className="flex h-full flex-col gap-6 rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:gap-8 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <div className="flex items-end gap-4 sm:gap-8">
              <span
                className="hero-heading shrink-0 font-black leading-none"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {project.num}
              </span>
              <div className="min-w-0 pb-1 sm:pb-3">
                <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#D7E2EA]/60 sm:text-sm">
                  {project.category}
                  {project.badge && (
                    <span className="ml-3 rounded-full bg-[linear-gradient(123deg,#18011F,#B600A8_40%,#BE4C00)] px-2.5 py-1 text-[10px] tracking-[0.16em] text-white">
                      {project.badge}
                    </span>
                  )}
                </p>
                <h3
                  className="mt-1 font-medium uppercase leading-none text-[#D7E2EA]"
                  style={{ fontSize: 'clamp(1.5rem, 3.4vw, 3.2rem)' }}
                >
                  {project.name}
                </h3>
              </div>
            </div>
            <p
              className="mt-4 max-w-xl font-light leading-relaxed text-[#D7E2EA]/75"
              style={{ fontSize: 'clamp(0.85rem, 1.4vw, 1.1rem)' }}
            >
              {project.summary}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#D7E2EA]/30 px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-[#D7E2EA] sm:text-xs"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
          <LiveProjectButton href={project.href} label={project.label} />
        </div>

        {project.frame === 'phone' ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {project.shots.map((shot) => (
              <img
                key={shot.src}
                src={shot.src}
                alt={shot.alt}
                className="h-[280px] w-full rounded-[28px] bg-[#161616] object-cover object-top sm:h-[340px] sm:rounded-[32px] md:h-[420px]"
              />
            ))}
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {project.shots.map((shot) => (
              <img
                key={shot.src}
                src={shot.src}
                alt={shot.alt}
                className="h-[190px] w-full rounded-[28px] object-cover object-top sm:h-[230px] sm:rounded-[36px] md:h-[280px] md:rounded-[40px]"
              />
            ))}
          </div>
        )}
      </motion.article>
    </div>
  )
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-24 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-28"
    >
      <FadeIn y={40}>
        <p className="mb-4 text-center text-xs font-medium uppercase tracking-[0.28em] text-[#D7E2EA]/70 sm:text-sm">
          Selected from 20 repositories
        </p>
        <h2
          className="hero-heading mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Projects
        </h2>
      </FadeIn>

      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.name} project={project} index={index} total={projects.length} />
        ))}
      </div>

      <div className="mx-auto mt-24 max-w-6xl sm:mt-32">
        <FadeIn y={30}>
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#D7E2EA]/60">
                The rest of the work
              </p>
              <h3
                className="hero-heading mt-2 font-black uppercase leading-none"
                style={{ fontSize: 'clamp(2rem, 6vw, 4.5rem)' }}
              >
                Also on GitHub
              </h3>
            </div>
            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-[#D7E2EA] transition-opacity hover:opacity-70"
            >
              github.com/rushma22
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </FadeIn>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {moreRepos.map((repo, index) => (
            <FadeIn key={repo.name} delay={index * 0.08} y={24}>
              <a
                href={repo.href}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col rounded-[28px] border-2 border-[#D7E2EA]/35 p-6 transition-colors duration-200 hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/5"
              >
                <div className="flex items-start justify-between gap-4">
                  <h4 className="text-xl font-medium uppercase tracking-wide text-[#D7E2EA]">
                    {repo.name}
                  </h4>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-[#D7E2EA] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </div>
                <p className="mt-3 flex-1 font-light leading-relaxed text-[#D7E2EA]/75">{repo.blurb}</p>
                <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#BBCCD7]">
                  {repo.stack}
                </p>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
