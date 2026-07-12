import { motion } from 'motion/react'
import { ArrowUpRight } from '@phosphor-icons/react'
import { PROJECTS } from '../content'
import BorderGlow from './BorderGlow'
import ScrollReveal from './ScrollReveal'
import Lightning from './Lightning'

export default function Projects() {
  return (
    <section id="work" className="relative py-32 md:py-48 bg-ink-900 overflow-hidden">
      {/* Lightning background layer */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30">
        <Lightning
          hue={90}
          xOffset={0}
          speed={0.4}
          intensity={0.3}
          size={1.8}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink-900/60 via-transparent to-ink-900/60 z-[1]" />

      <div className="relative z-10 content-container">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-20">
          <div>
            <div className="label mb-6">Selected / 2024 to 2026</div>
            <ScrollReveal
              baseOpacity={0}
              baseRotation={1.5}
              blurStrength={5}
              enableBlur={true}
              containerClassName=""
              textClassName="projects-heading !font-sans text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98] tracking-[-0.03em] text-bone-50 text-balance !font-[400] !m-0"
              wordAnimationEnd="bottom bottom"
            >
              A small body of work, carefully made.
            </ScrollReveal>
          </div>
          <a
            href="#contact"
            className="group flex items-center gap-3 text-bone-50 hover:text-accent transition-colors"
          >
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em]">
              See full archive
            </span>
            <ArrowUpRight size={14} weight="bold" className="transition-transform group-hover:rotate-45" />
          </a>
        </div>

        {/* Project cards */}
        <div className="space-y-8">
          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <BorderGlow
                backgroundColor="#101012"
                borderRadius={16}
                glowRadius={30}
                edgeSensitivity={20}
                glowIntensity={0.7}
                coneSpread={20}
                glowColor="80 100 50"
                colors={['#c8ff00', '#84cc16', '#65a30d']}
                fillOpacity={0.2}
                animated={true}
              >
                <article className="group grid grid-cols-1 md:grid-cols-12 gap-6 p-6 md:p-8">
                  {/* Image */}
                  <div className="md:col-span-7 relative aspect-[16/10] overflow-hidden bg-ink-800 rounded-lg">
                    <img
                      src={p.img}
                      alt={p.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 px-2 py-1 bg-bone-50/95 text-ink-950 font-mono text-[9px] uppercase tracking-[0.22em]">
                      {p.tag}
                    </div>
                    <div className="absolute inset-0 bg-ink-950/0 group-hover:bg-ink-950/10 transition-colors duration-500" />
                    <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-accent text-ink-950 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-2 group-hover:translate-y-0">
                      <ArrowUpRight size={18} weight="bold" />
                    </div>
                  </div>

                  {/* Meta */}
                  <div className="md:col-span-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 label mb-4">
                        <span>{p.discipline}</span>
                        <span className="text-white/30">/</span>
                        <span>{p.year}</span>
                      </div>
                      <h3 className="text-3xl md:text-4xl tracking-[-0.02em] text-bone-50 leading-[1.05] group-hover:text-accent transition-colors">
                        {p.title}
                      </h3>
                      <p className="mt-5 text-bone-100/70 leading-relaxed max-w-[42ch]">
                        {p.blurb}
                      </p>
                    </div>
                    <div className="mt-8 flex items-center gap-2 label">
                      <span>View case study</span>
                      <ArrowUpRight size={12} weight="bold" className="transition-transform group-hover:rotate-45" />
                    </div>
                  </div>
                </article>
              </BorderGlow>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
