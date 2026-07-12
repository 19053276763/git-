import { motion } from 'motion/react'
import { ArrowUpRight, EnvelopeSimple, Phone } from '@phosphor-icons/react'
import { STATS } from '../content'
import BorderGlow from './BorderGlow'
import ScrollReveal from './ScrollReveal'

export default function About() {
  return (
    <section id="about" className="relative py-32 md:py-48">
      <div className="content-container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Portrait / identity column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-5"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink-800">
              <img
                src="https://picsum.photos/seed/zhao-jianjiu-portrait-ink/800/1000"
                alt="Portrait of Zhao Jianjiu"
                className="h-full w-full object-cover grayscale hover:grayscale-0 transition-[filter] duration-700"
              />
              <div className="absolute top-4 left-4 px-2 py-1 bg-accent text-ink-950 font-mono text-[9px] uppercase tracking-[0.22em]">
                Portrait
              </div>
              <div className="absolute bottom-4 right-4 label text-white/60">
                Tianjin, 2026
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2 label">
              <div className="flex items-center gap-2">
                <EnvelopeSimple size={12} weight="bold" />
                <span>hello@jianjiu.studio</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={12} weight="bold" />
                <span>+86 190 5326 7676</span>
              </div>
            </div>
          </motion.div>

          {/* Bio column */}
          <div className="md:col-span-7 flex flex-col justify-between">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <div className="label mb-8">About / 002</div>
              <h2 className="text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.02] tracking-[-0.03em] text-bone-50 text-balance">
                I build <span className="display-italic text-bone-100/80">quietly</span> for the people who care about <span className="text-accent">the work.</span>
              </h2>
              <div className="mt-10 space-y-5 text-bone-100/70 text-lg leading-relaxed max-w-[60ch]">
                <ScrollReveal
                  baseOpacity={0}
                  baseRotation={2}
                  blurStrength={6}
                  enableBlur={true}
                  wordAnimationEnd="bottom bottom"
                >
                  I am Zhao Jianjiu, a visual designer working at the intersection of brand systems, editorial typography, and AI direction. My practice is small, slow, and on purpose.
                </ScrollReveal>
                <ScrollReveal
                  baseOpacity={0}
                  baseRotation={2}
                  blurStrength={6}
                  enableBlur={true}
                  wordAnimationEnd="bottom bottom"
                >
                  I trained as a graphic designer in Tianjin and have spent the last seven years building identities and image systems for studios, journals, and product teams in Asia and Europe. I run a one-person studio and take on a handful of projects each year.
                </ScrollReveal>
                <ScrollReveal
                  baseOpacity={0}
                  baseRotation={2}
                  blurStrength={6}
                  enableBlur={true}
                  wordAnimationEnd="bottom bottom"
                >
                  Recent collaborations include Quartz Health (Berlin), Mossland (London), and the Aether Index (Singapore). My work has been recognized by the Type Directors Club and Brand New.
                </ScrollReveal>
              </div>

              <a
                href="#contact"
                className="group inline-flex items-center gap-3 mt-12 text-bone-50 hover:text-accent transition-colors"
              >
                <span className="font-mono text-[10.5px] uppercase tracking-[0.22em]">
                  Read full bio
                </span>
                <ArrowUpRight size={14} weight="bold" className="transition-transform group-hover:rotate-45" />
              </a>
            </motion.div>

            {/* Stats grid with BorderGlow */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10"
            >
              {STATS.map((s, i) => (
                <BorderGlow
                  key={s.label}
                  backgroundColor="#0a0a0b"
                  borderRadius={0}
                  glowRadius={20}
                  edgeSensitivity={20}
                  glowIntensity={0.6}
                  coneSpread={25}
                  glowColor="80 100 50"
                  colors={['#c8ff00', '#84cc16', '#a3e635']}
                  fillOpacity={0.2}
                >
                  <div className="pt-6 pb-2 px-4 md:px-6 h-full">
                    <div className="font-sans text-4xl md:text-5xl text-bone-50 tracking-[-0.03em] leading-none">
                      {s.value}
                    </div>
                    <div className="label mt-3">{s.label}</div>
                  </div>
                </BorderGlow>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
