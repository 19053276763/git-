import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight, ArrowDown } from '@phosphor-icons/react'
import { SITE } from '../content'
import PixelSnow from './PixelSnow'
import TextType from './TextType'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08])

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100dvh] w-full overflow-hidden"
    >
      {/* Video background */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ scale }}
      >
        <video
          className="h-full w-full object-cover opacity-50"
          autoPlay
          loop
          muted
          playsInline
          poster="https://picsum.photos/seed/jianjiu-hero-grain-ink/1920/1080"
        >
          <source
            src="https://cdn.coverr.co/videos/coverr-clouds-from-an-airplane-window-1583/1080p.mp4"
            type="video/mp4"
          />
        </video>
        {/* Vignette + tint */}
        <div className="absolute inset-0 bg-ink-950/40" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at center, transparent 0%, rgba(10,10,11,0.6) 60%, rgba(10,10,11,0.95) 100%)',
          }}
        />
        {/* Subtle scan-line texture */}
        <div
          className="absolute inset-0 opacity-[0.07] mix-blend-overlay"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(255,255,255,0.3) 0px, rgba(255,255,255,0.3) 1px, transparent 1px, transparent 3px)',
          }}
        />
      </motion.div>

      {/* PixelSnow overlay */}
      <div className="absolute inset-0 z-[1]">
        <PixelSnow
          color="#ffffff"
          flakeSize={0.008}
          minFlakeSize={1.0}
          pixelResolution={280}
          speed={0.8}
          density={0.25}
          direction={135}
          brightness={0.6}
          depthFade={10}
          farPlane={18}
          variant="square"
        />
      </div>

      {/* Content */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 content-container flex min-h-[100dvh] flex-col justify-between pt-28 pb-12"
      >
        {/* Top status strip */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            <span className="label">{SITE.availability}</span>
          </div>
          <div className="hidden md:flex items-center gap-6 label">
            <span>Tianjin 14:23</span>
            <span className="text-white/30">/</span>
            <span>39°C clear</span>
          </div>
        </motion.div>

        {/* Center: name + headline */}
        <div className="flex-1 flex flex-col justify-center max-w-[1500px]">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-sans text-[clamp(3.5rem,9vw,9rem)] leading-[0.92] tracking-[-0.04em] text-bone-50 text-balance"
          >
            Zhao Jianjiu
            <br />
            <span className="display-italic text-bone-100/80">designs</span>{' '}
            <span className="text-accent">
              <TextType
                text={[
                  'the synthetic.',
                  'the intangible.',
                  'the future.',
                  'with intent.',
                ]}
                typingSpeed={80}
                deletingSpeed={40}
                pauseDuration={2500}
                showCursor={true}
                cursorCharacter="▎"
                cursorBlinkDuration={0.6}
                initialDelay={1500}
                loop={true}
              />
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-end"
          >
            <p className="md:col-span-6 text-bone-100/70 text-lg leading-relaxed max-w-[55ch]">
              {SITE.tagline} Brand systems, AI direction, and editorial work for studios who care more about what gets made than what gets shipped.
            </p>

            <div className="md:col-span-6 flex flex-wrap items-center gap-3 md:justify-end">
              <a
                href="#work"
                className="group flex items-center gap-3 px-6 py-3 bg-accent text-ink-950 font-mono text-[10.5px] uppercase tracking-[0.22em] hover:bg-bone-50 transition-colors"
              >
                <span>View selected work</span>
                <ArrowUpRight size={14} weight="bold" className="transition-transform group-hover:rotate-45" />
              </a>
              <a
                href="#contact"
                className="group flex items-center gap-3 px-6 py-3 border border-white/15 text-bone-50 font-mono text-[10.5px] uppercase tracking-[0.22em] hover:border-accent hover:text-accent transition-colors"
              >
                <span>Get in touch</span>
                <ArrowUpRight size={14} weight="bold" className="transition-transform group-hover:rotate-45" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom meta strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex items-end justify-between border-t border-white/10 pt-6"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full">
            <div>
              <div className="label mb-2">Practice</div>
              <div className="text-bone-50 text-sm">{SITE.role}</div>
            </div>
            <div>
              <div className="label mb-2">Based in</div>
              <div className="text-bone-50 text-sm">{SITE.location}</div>
            </div>
            <div>
              <div className="label mb-2">Reach me</div>
              <div className="text-bone-50 text-sm">{SITE.email}</div>
            </div>
            <div className="flex items-end justify-end">
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="flex items-center gap-2 label"
              >
                <span>Scroll</span>
                <ArrowDown size={12} weight="bold" />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
