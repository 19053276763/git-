import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight } from '@phosphor-icons/react'
import { SITE, NAV } from '../content'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  const blur = useTransform(scrollY, [0, 200], [0, 12])
  const bgOpacity = useTransform(scrollY, [0, 200], [0, 0.6])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="absolute inset-0 -z-10 border-b border-white/5"
        style={{
          backgroundColor: useTransform(bgOpacity, (v) => `rgba(10,10,11,${v})`),
          backdropFilter: useTransform(blur, (v) => `blur(${v}px)`),
        }}
      />
      <div className="content-container flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-2 group">
          <span className="display-italic text-2xl text-bone-50">J</span>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-white/60 group-hover:text-accent transition-colors">
            {SITE.name}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-white/60 hover:text-accent transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/resume.html"
            className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-accent hover:text-bone-50 transition-colors"
          >
            Resume
          </a>
        </nav>

        <a
          href="#contact"
          className="group flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.22em] text-bone-50 hover:text-accent transition-colors"
        >
          <span>Start a project</span>
          <ArrowUpRight size={14} weight="bold" className="transition-transform group-hover:rotate-45" />
        </a>
      </div>
    </motion.header>
  )
}
