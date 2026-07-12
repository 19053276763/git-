import { motion } from 'motion/react'
import { CAPABILITIES } from '../content'
import BorderGlow from './BorderGlow'
import ScrollReveal from './ScrollReveal'

export default function Capabilities() {
  return (
    <section id="capabilities" className="relative py-32 md:py-48">
      <div className="content-container">
        {/* Section header */}
        <div className="mb-20">
          <div className="label mb-6">Practice / 003</div>
          <ScrollReveal
            baseOpacity={0}
            baseRotation={1.5}
            blurStrength={5}
            enableBlur={true}
            containerClassName=""
            textClassName="capabilities-heading !font-sans text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98] tracking-[-0.03em] text-bone-50 text-balance !font-[400] !m-0"
            wordAnimationEnd="bottom bottom"
          >
            Six things I do, well enough to charge for.
          </ScrollReveal>
        </div>

        {/* Capability grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10">
          {CAPABILITIES.map((c, i) => (
            <motion.div
              key={c.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1 }}
              className="relative"
            >
              <BorderGlow
                backgroundColor="#0a0a0b"
                borderRadius={0}
                glowRadius={30}
                edgeSensitivity={25}
                glowIntensity={0.8}
                coneSpread={20}
                glowColor="80 100 50"
                colors={['#c8ff00', '#84cc16', '#a3e635']}
                className="min-h-[320px]"
                fillOpacity={0.3}
              >
                <div className="p-8 md:p-10 flex flex-col justify-between min-h-[320px] flex-1">
                  <div className="flex items-start justify-between">
                    <div className="font-mono text-xs text-white/40 tracking-[0.2em]">
                      {c.n}
                    </div>
                    <div className="w-6 h-6 border border-white/20 transition-all duration-500" />
                  </div>
                  <div>
                    <h3 className="text-2xl md:text-3xl tracking-[-0.02em] text-bone-50 leading-[1.05]">
                      {c.title}
                    </h3>
                    <p className="mt-4 text-bone-100/60 text-sm leading-relaxed max-w-[36ch]">
                      {c.body}
                    </p>
                  </div>
                </div>
              </BorderGlow>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
