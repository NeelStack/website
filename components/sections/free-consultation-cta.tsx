import Link from 'next/link'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { Button } from '@/components/ui/button'
import { SectionBackdropImage } from '@/components/ui/section-backdrop-image'
import { ArrowRight, ShieldCheck, Clock, CheckCircle2 } from 'lucide-react'

const TRUST_REASSURANCES = [
  { label: '20-Min Engineering Consultation', icon: CheckCircle2 },
  { label: 'Mutual NDA & IP Protection Available', icon: ShieldCheck },
  { label: 'Reply Within 1 Business Day (Mon–Sat, 9 AM–7 PM IST)', icon: Clock },
]

export function FreeConsultationCTA() {
  return (
    <Section className="relative z-10 border-t border-border/50 py-10 sm:py-14 md:py-16 lg:py-20">
      <Container size="lg">
        <div className="relative rounded-[2.5rem] p-px overflow-hidden group shadow-2xl">
          {/* Animated gradient border */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-rose-500 opacity-30 group-hover:opacity-50 transition-opacity duration-700" />

          {/* Inner content */}
          <div className="relative rounded-[2.4rem] bg-card/90 backdrop-blur-xl border border-border/40 p-5 sm:p-12 md:p-16 overflow-hidden flex flex-col items-center text-center z-10 space-y-5 sm:space-y-7">
            {/* Architectural horizon backdrop (homepage CTA only) */}
            <SectionBackdropImage
              lightSrc="/images/backgrounds/cta-horizon-light.webp"
              darkSrc="/images/backgrounds/cta-horizon-dark.webp"
              sizes="(max-width: 1280px) 100vw, 1152px"
              maskClassName="[mask-image:radial-gradient(ellipse_92%_88%_at_50%_45%,black_25%,transparent_95%)]"
              lightOpacityClass="opacity-75"
              darkOpacityClass="opacity-75"
              scrimClassName="bg-radial from-transparent via-card/25 to-card/70"
              className="z-0"
            />

            {/* Ambient glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />

            <h2 className="font-heading text-[1.75rem] sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight leading-tight max-w-3xl relative z-10">
              Have a software challenge?{' '}
              <br className="hidden sm:block" />{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-rose-400">
                {"Let's build the right solution."}
              </span>
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto relative z-10">
              Tell us about your project, timeline, and goals. We will provide a direct architectural review and engineering scope without sales pressure.
            </p>

            {/* CTA Button */}
            <div className="relative z-20 pt-1 sm:pt-2 w-full sm:w-auto">
              <Button
                asChild
                variant="3d-yellow"
                size="xl"
                className="w-full sm:w-auto h-12.5 sm:h-14 md:h-15 px-6 sm:px-10 text-[15px] sm:text-base md:text-lg rounded-2xl flex items-center justify-center gap-3 cursor-pointer shadow-xl hover:scale-105 transition-transform"
              >
                <Link href="/contact" className="flex items-center justify-center gap-3">
                  Start a Conversation
                  <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </Link>
              </Button>
            </div>

            {/* Trust Assurance Strip */}
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-3 relative z-10 text-xs text-muted-foreground">
              {TRUST_REASSURANCES.map(({ label, icon: Icon }) => (
                <div key={label} className="flex items-center gap-1.5 font-medium">
                  <Icon className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
