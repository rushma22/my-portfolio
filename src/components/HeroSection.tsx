import { FadeIn } from './FadeIn'
import { Magnet } from './Magnet'
import { ContactButton } from './ContactButton'
import { PORTRAIT } from '../data'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export function HeroSection() {
  return (
    <section className="relative flex h-screen flex-col overflow-x-clip">
      <FadeIn delay={0} y={-20} as="nav" className="relative z-30">
        <div className="flex items-center justify-between px-6 pt-6 md:px-10 md:pt-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
            >
              {link.label}
            </a>
          ))}
        </div>
      </FadeIn>

      <FadeIn delay={0.15} y={40} className="relative z-0 mt-6 overflow-hidden sm:mt-4 md:-mt-5">
        <h1
          className="hero-heading w-full whitespace-nowrap text-left font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(2.7rem, 11.4vw, 13.5rem)' }}
        >
          Hi, i&apos;m rushma
        </h1>
      </FadeIn>

      <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-[168px] -translate-x-1/2 -translate-y-1/2 sm:top-auto sm:bottom-0 sm:w-[200px] sm:translate-y-0 md:w-[240px] lg:w-[280px]">
        <FadeIn delay={0.6} y={30} className="pointer-events-auto">
          <Magnet padding={150} strength={3}>
            <div className="relative">
              <div
                className="absolute inset-8 -z-10 opacity-70 blur-3xl"
                style={{
                  background:
                    'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                }}
              />
              <img
                src={PORTRAIT}
                alt="Rushma Najeeb"
                className="aspect-[4/5] w-full rounded-[28px] border-2 border-[#D7E2EA] object-cover object-[center_18%] shadow-[0_30px_80px_rgba(0,0,0,0.45)] sm:rounded-[36px]"
              />
            </div>
          </Magnet>
        </FadeIn>
      </div>

      <div className="relative z-20 mt-auto flex items-end justify-between px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="max-w-[160px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] [text-shadow:0_8px_24px_rgba(12,12,12,0.95)] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            a software engineer driven by products that stay with people
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  )
}
