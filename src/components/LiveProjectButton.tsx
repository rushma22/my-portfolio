import { ArrowUpRight } from 'lucide-react'

type LiveProjectButtonProps = {
  href: string
  label?: string
}

export function LiveProjectButton({ href, label = 'Live Project' }: LiveProjectButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full border-2 border-[#D7E2EA] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 sm:w-auto sm:px-10 sm:py-3.5 sm:text-base"
    >
      {label}
      <ArrowUpRight className="h-4 w-4" aria-hidden />
    </a>
  )
}
