import { motion } from 'motion/react'
import { ArrowUpRight, EnvelopeSimple, MapPin, Phone } from '@phosphor-icons/react'
import { SITE } from '../content'
import GhostCursor from './GhostCursor'
import ScrollReveal from './ScrollReveal'

export default function Contact() {
  return (
    <section id="contact" className="relative min-h-[100dvh] bg-ink-950 grid-bg">
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-950 to-ink-900" />

      {/* GhostCursor background layer - behind content, very subtle, edge-only */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <GhostCursor
          color="#c8ff00"
          brightness={0.12}
          trailLength={8}
          inertia={0.08}
          grainIntensity={0.02}
          bloomStrength={0.03}
          bloomRadius={0.5}
          bloomThreshold={0.05}
          edgeIntensity={0}
          fadeDelayMs={1500}
          fadeDurationMs={1000}
          mixBlendMode="screen"
        />
      </div>

      <div className="relative content-container min-h-[100dvh] flex flex-col justify-between py-32 md:py-40">
        {/* Top label */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            <span className="label">Available / Q3 2026</span>
          </div>
          <div className="label hidden md:block">Replies within 48 hours</div>
        </motion.div>

        {/* Center: big call-to-write */}
        <div className="flex-1 flex flex-col justify-center max-w-[1500px]">
          <ScrollReveal
            baseOpacity={0}
            baseRotation={1.5}
            blurStrength={5}
            enableBlur={true}
            containerClassName=""
            textClassName="contact-heading !font-sans text-[clamp(3rem,9vw,9rem)] leading-[0.92] tracking-[-0.04em] text-bone-50 text-balance !font-[400] !m-0"
            wordAnimationEnd="bottom bottom"
          >
            Have something in mind?
          </ScrollReveal>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-8"
          >
            <ScrollReveal
              baseOpacity={0}
              baseRotation={2}
              blurStrength={5}
              enableBlur={true}
              wordAnimationEnd="bottom bottom"
              containerClassName="md:col-span-6"
              textClassName="text-bone-100/70 text-lg leading-relaxed max-w-[55ch]"
            >
              I take on a small number of engagements each year. Brand systems, AI direction, and editorial work are my main practices. Tell me about the project, the team, and the deadline.
            </ScrollReveal>

            <div className="md:col-span-6 flex flex-wrap items-end justify-end gap-3">
              <a
                href={`mailto:${SITE.email}`}
                className="group flex items-center gap-4 px-8 py-4 bg-accent text-ink-950 hover:bg-bone-50 transition-colors"
              >
                <EnvelopeSimple size={18} weight="bold" />
                <span className="font-mono text-[11px] uppercase tracking-[0.22em]">
                  {SITE.email}
                </span>
                <ArrowUpRight size={14} weight="bold" className="transition-transform group-hover:rotate-45" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom: footer grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="border-t border-white/10 pt-8 grid grid-cols-2 md:grid-cols-12 gap-6"
        >
          <div className="md:col-span-3">
            <div className="label mb-2">Studio</div>
            <div className="text-bone-50 text-sm">Zhao Jianjiu</div>
            <div className="text-bone-100/60 text-xs mt-1">Visual Design Practice</div>
          </div>
          <div className="md:col-span-3">
            <div className="label mb-2 flex items-center gap-2">
              <MapPin size={10} weight="bold" />
              <span>Location</span>
            </div>
            <div className="text-bone-50 text-sm">{SITE.location}</div>
          </div>
          <div className="md:col-span-3">
            <div className="label mb-2 flex items-center gap-2">
              <Phone size={10} weight="bold" />
              <span>Phone</span>
            </div>
            <div className="text-bone-50 text-sm">{SITE.phone}</div>
          </div>
          <div className="md:col-span-3 flex md:justify-end items-end">
            <div className="text-right">
              <div className="label mb-2">Elsewhere</div>
              <div className="flex md:justify-end gap-3 text-bone-50 text-sm flex-wrap items-center">
                <a href="#" className="hover:text-accent transition-colors">Are.na</a>
                <span className="text-white/30">/</span>
                <a href="#" className="hover:text-accent transition-colors">Read.cv</a>
                <span className="text-white/30">/</span>
                <a
                  href="https://github.com/19053276763/git-"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 hover:from-purple-300 hover:via-pink-300 hover:to-yellow-300 transition-all duration-300"
                >
                  ★ GitHub
                </a>
                <span className="text-white/30">/</span>
                <a href="#" className="hover:text-accent transition-colors">IG</a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Wordmark at the very bottom */}
        <div className="mt-12 -mx-8 md:-mx-12 lg:-mx-16 overflow-hidden">
          <div className="display-italic text-[clamp(4rem,18vw,18rem)] leading-none text-bone-50/[0.04] text-center whitespace-nowrap select-none">
            Zhao Jianjiu
          </div>
        </div>
      </div>
    </section>
  )
}
