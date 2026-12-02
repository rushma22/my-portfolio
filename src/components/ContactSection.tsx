import { Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { FadeIn } from './FadeIn'
import { ContactButton } from './ContactButton'
import { EMAIL, GITHUB, LINKEDIN } from '../data'

const channels = [
  { label: 'GitHub', href: GITHUB, icon: Github, value: 'rushma22' },
  { label: 'LinkedIn', href: LINKEDIN, icon: Linkedin, value: 'rushmanajeeb' },
  { label: 'Email', href: `mailto:${EMAIL}`, icon: Mail, value: EMAIL },
]

export function ContactSection() {
  return (
    <section id="contact" className="bg-[#0C0C0C] px-5 pb-16 pt-8 sm:px-8 md:px-10 md:pb-20">
      <div className="mx-auto max-w-5xl">
        <FadeIn y={40}>
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#D7E2EA]/60 sm:text-sm">
            Available for internships, builds, and product conversations
          </p>
          <h2
            className="hero-heading mt-3 font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Contact
          </h2>
        </FadeIn>

        <FadeIn y={24} delay={0.1} className="mt-10 flex items-center gap-2 text-[#D7E2EA]">
          <MapPin className="h-4 w-4" aria-hidden />
          <p className="font-light uppercase tracking-[0.22em]">Kandy, Sri Lanka</p>
        </FadeIn>

        <FadeIn y={20} delay={0.15}>
          <a
            href={`mailto:${EMAIL}`}
            className="hero-heading mt-6 inline-block font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(1.35rem, 4.2vw, 3.4rem)' }}
          >
            {EMAIL}
          </a>
        </FadeIn>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {channels.map((channel, index) => {
            const Icon = channel.icon
            return (
              <FadeIn key={channel.label} delay={0.1 + index * 0.08} y={20}>
                <a
                  href={channel.href}
                  target={channel.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={channel.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                  className="flex h-full items-center justify-between gap-4 rounded-[28px] border-2 border-[#D7E2EA]/40 px-5 py-5 transition-colors duration-200 hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/5"
                >
                  <span>
                    <span className="block text-[11px] font-medium uppercase tracking-[0.22em] text-[#D7E2EA]/60">
                      {channel.label}
                    </span>
                    <span className="mt-1 block font-medium text-[#D7E2EA]">{channel.value}</span>
                  </span>
                  <Icon className="h-5 w-5 text-[#D7E2EA]" aria-hidden />
                </a>
              </FadeIn>
            )
          })}
        </div>

        <FadeIn y={16} delay={0.35} className="mt-12">
          <ContactButton href={`mailto:${EMAIL}`} />
        </FadeIn>

        <p className="mt-16 text-xs uppercase tracking-[0.22em] text-[#D7E2EA]/45">
          Rushma Najeeb · 2026
        </p>
      </div>
    </section>
  )
}
