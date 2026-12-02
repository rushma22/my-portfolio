import { useEffect, useState } from 'react'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FadeIn } from './FadeIn'
import { AnimatedText } from './AnimatedText'
import { ContactButton } from './ContactButton'
import { ABOUT, education, experience, skills } from '../data'

const decorations = [
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
    alt: 'Decorative moon',
    className: 'top-[4%] left-[1%] w-[120px] sm:left-[2%] sm:w-[160px] md:left-[4%] md:w-[210px]',
    delay: 0.1,
    x: -80,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
    alt: 'Decorative 3D object',
    className: 'bottom-[8%] left-[3%] w-[100px] sm:left-[6%] sm:w-[140px] md:left-[10%] md:w-[180px]',
    delay: 0.25,
    x: -80,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
    alt: 'Decorative lego icon',
    className: 'top-[4%] right-[1%] w-[120px] sm:right-[2%] sm:w-[160px] md:right-[4%] md:w-[210px]',
    delay: 0.15,
    x: 80,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
    alt: 'Decorative 3D group',
    className:
      'bottom-[8%] right-[3%] w-[130px] sm:right-[6%] sm:w-[170px] md:right-[10%] md:w-[220px]',
    delay: 0.3,
    x: 80,
  },
]

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '50px', amount: 0.4 })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    const start = performance.now()
    const duration = 1100
    let frame = 0
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - (1 - progress) ** 3
      setValue(Math.round(eased * to))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, to])

  return <span ref={ref}>{String(value).padStart(2, '0')}</span>
}

export function AboutSection() {
  const [repos, setRepos] = useState(20)

  useEffect(() => {
    const controller = new AbortController()
    fetch('https://api.github.com/users/rushma22', { signal: controller.signal })
      .then((response) => response.json())
      .then((data: { public_repos?: number }) => {
        if (typeof data.public_repos === 'number') setRepos(data.public_repos)
      })
      .catch(() => {})
    return () => controller.abort()
  }, [])

  const stats = [
    { value: repos, label: 'Public repositories' },
    { value: 6, label: 'Featured builds' },
    { value: 2, label: 'Years in industry' },
    { value: 4, label: 'PlateUp codebases' },
  ]

  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center overflow-hidden px-5 py-20 sm:px-8 md:px-10"
    >
      {decorations.map((item) => (
        <FadeIn
          key={item.src}
          delay={item.delay}
          x={item.x}
          y={0}
          duration={0.9}
          className={`pointer-events-none absolute z-0 ${item.className}`}
        >
          <img src={item.src} alt={item.alt} className="h-auto w-full" />
        </FadeIn>
      ))}

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn delay={0} y={40} className="text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.28em] text-[#D7E2EA]/70 sm:text-sm">
            Rushma Najeeb · Kandy, Sri Lanka
          </p>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            About me
          </h2>
        </FadeIn>

        <div className="flex w-full flex-col items-center gap-16 sm:gap-20 md:gap-24">
          <div className="flex w-full flex-col items-center gap-10 sm:gap-12">
            <AnimatedText
              text={ABOUT}
              className="max-w-[560px] text-center font-medium leading-relaxed text-[#D7E2EA]"
              style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
            />

            <FadeIn y={24} delay={0.1} className="w-full max-w-4xl">
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[28px] border border-[#D7E2EA]/20 bg-[#D7E2EA]/20 md:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="bg-[#0C0C0C] px-3 py-6 text-center sm:px-4 sm:py-8">
                    <p
                      className="stat-value font-black leading-none"
                      style={{ fontSize: 'clamp(2.6rem, 6vw, 4.6rem)' }}
                    >
                      <CountUp to={stat.value} />
                    </p>
                    <p className="mt-3 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-[#D7E2EA] sm:text-xs">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn y={20} delay={0.15} className="flex max-w-3xl flex-wrap justify-center gap-2">
              <span className="rounded-full bg-[linear-gradient(123deg,#18011F_7%,#B600A8_37%,#7621B0_72%,#BE4C00_100%)] px-4 py-2 text-[11px] font-medium uppercase tracking-widest text-white sm:text-xs">
                SQL for Data Analytics
              </span>
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-[#D7E2EA]/30 px-4 py-2 text-[11px] font-medium uppercase tracking-widest text-[#D7E2EA] sm:text-xs"
                >
                  {skill}
                </span>
              ))}
            </FadeIn>

            <FadeIn y={24} delay={0.2} className="w-full max-w-3xl">
              <ul>
                {experience.map((item) => (
                  <li
                    key={`${item.org}-${item.time}`}
                    className="border-t border-[rgba(215,226,234,0.15)] py-5 last:border-b"
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <p className="text-lg font-medium uppercase tracking-wide text-[#D7E2EA] sm:text-xl">
                        {item.role}
                        {item.current && (
                          <span className="ml-3 align-middle text-[10px] tracking-[0.2em] text-[#B600A8]">
                            Now
                          </span>
                        )}
                      </p>
                      <p className="text-sm font-light uppercase tracking-wider text-[#D7E2EA]/70">
                        {item.time}
                      </p>
                    </div>
                    <p className="mt-1 text-sm font-medium uppercase tracking-widest text-[#BBCCD7]">
                      {item.org}
                    </p>
                    <p className="mt-2 max-w-2xl font-light leading-relaxed text-[#D7E2EA]/75">
                      {item.note}
                    </p>
                  </li>
                ))}
              </ul>
              <div className="mt-8 space-y-2 text-center">
                {education.map((item) => (
                  <p key={item.school} className="font-light leading-relaxed text-[#D7E2EA]/80">
                    <span className="font-medium text-[#D7E2EA]">{item.school}</span>
                    {' · '}
                    {item.program}
                    {' · '}
                    {item.time}
                  </p>
                ))}
              </div>
            </FadeIn>
          </div>

          <ContactButton />
        </div>
      </div>
    </section>
  )
}
