import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'

const fadeProps = (delay: number) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: 'easeOut' as const },
})

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-hero-gradient">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[700px] h-[700px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(201,162,39,0.12) 0%, transparent 70%)' }} />
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(107,133,200,0.1) 0%, transparent 70%)' }} />
        <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#c9a227" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
        <motion.div animate={{ y: [0, -20, 0], opacity: [0.4, 0.7, 0.4] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-32 left-16 w-3 h-3 rounded-full bg-gold-500" />
        <motion.div animate={{ y: [0, 15, 0], opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-40 left-1/3 w-2 h-2 rounded-full bg-gold-400" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Text */}
          <div className="order-2 lg:order-1">
            <motion.div {...fadeProps(0)} className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-gold-500" />
              <span className="text-gold-400 text-xs tracking-[0.25em] uppercase font-body">Adefare Emmanuel Ministries</span>
            </motion.div>

            <motion.h1 {...fadeProps(0.15)} className="font-display text-white leading-[1.1] mb-6" style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)' }}>
              Raising a Generation{' '}
              <span className="italic text-gold-gradient">Rooted in Christ</span>
            </motion.h1>

            <motion.p {...fadeProps(0.3)} className="font-scripture text-white/70 text-xl leading-relaxed mb-4 italic">
              "Through prayer, discipleship, evangelism, and the teaching of God's Word."
            </motion.p>

            <motion.p {...fadeProps(0.4)} className="font-body text-white/50 text-sm mb-10">
              — Acts 19:8–10 | Romans 10:14–15
            </motion.p>

            <motion.div {...fadeProps(0.5)} className="flex flex-wrap gap-4">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link to="/bethel" className="inline-flex items-center gap-2 px-7 py-3.5 bg-gold-500 text-navy-950 font-bold rounded-sm hover:bg-gold-400 transition-all font-body text-sm tracking-wide">
                  Attend Bethel <ArrowRight size={16} />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link to="/school-of-tyrannus" className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/30 text-white font-body text-sm tracking-wide hover:border-gold-500/60 hover:text-gold-300 transition-all rounded-sm">
                  Join School of Tyrannus
                </Link>
              </motion.div>
            </motion.div>

            <motion.div {...fadeProps(0.65)} className="mt-14 flex gap-10">
              {[
                { num: '10+', label: 'Years of Ministry' },
                { num: '50+', label: 'Campuses Reached' },
                { num: '1000+', label: 'Lives Transformed' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-gold-400 text-2xl font-bold">{stat.num}</div>
                  <div className="font-body text-white/50 text-xs mt-0.5">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, x: 60, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
              className="relative"
            >
              <div className="absolute -inset-4 rounded-full border border-gold-500/20" />
              <div className="absolute -inset-8 rounded-full border border-gold-500/10" />
              <svg className="absolute -top-6 -right-6 w-32 h-32 text-gold-500/40" viewBox="0 0 100 100" fill="none">
                <path d="M 10 90 A 80 80 0 0 1 90 10" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" />
              </svg>

              <div className="relative w-72 h-96 sm:w-80 sm:h-[440px] lg:w-96 lg:h-[520px] rounded-2xl overflow-hidden border border-gold-500/30 shadow-2xl">
                <img src="/adefare.png" alt="Adefare Emmanuel" className="w-full h-full object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <div className="backdrop-blur-sm bg-navy-950/60 border border-gold-500/30 rounded-lg px-4 py-3">
                    <div className="font-display text-white font-semibold text-lg">Adefare Emmanuel</div>
                    <div className="text-gold-400 text-xs tracking-widest uppercase mt-0.5">Minister of the Gospel</div>
                  </div>
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-6 top-16 bg-navy-800 border border-gold-500/40 rounded-xl px-4 py-3 shadow-xl"
              >
                <div className="text-gold-400 text-xs font-body font-bold uppercase tracking-wider">Bethel</div>
                <div className="text-white text-sm font-display font-semibold mt-0.5">Next Gathering</div>
                <div className="text-white/60 text-xs mt-0.5 font-body">March 28, 2025</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
        <span className="text-xs tracking-widest uppercase font-body">Scroll</span>
        <ChevronDown size={16} />
      </motion.div>
    </section>
  )
}
