import { motion } from 'framer-motion'
import { type ReactNode } from 'react'

interface PageHeroProps {
  label: string
  title: string
  highlight?: string
  subtitle?: string
  children?: ReactNode
}

export default function PageHero({ label, title, highlight, subtitle, children }: PageHeroProps) {
  return (
    <section className="relative bg-hero-gradient py-36 px-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <pattern id="pg" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#c9a227" strokeWidth="0.5" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#pg)" />
          </svg>
        </div>
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px]"
          style={{ background: 'radial-gradient(ellipse, rgba(201,162,39,0.1) 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-10 bg-gold-500/60" />
            <span className="text-gold-400/80 text-xs tracking-[0.25em] uppercase font-body">{label}</span>
            <div className="h-px w-10 bg-gold-500/60" />
          </div>
          <h1 className="font-display text-white text-5xl lg:text-6xl font-bold mb-5 leading-tight">
            {title}{' '}
            {highlight && <span className="text-gold-gradient italic">{highlight}</span>}
          </h1>
          {subtitle && (
            <p className="font-body text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
              {subtitle}
            </p>
          )}
          {children}
        </motion.div>
      </div>
    </section>
  )
}
