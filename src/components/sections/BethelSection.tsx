import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Flame, ArrowRight } from 'lucide-react'

export default function BethelSection() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-28 px-6">
      {/* Background radial */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px]"
          style={{ background: 'radial-gradient(ellipse, rgba(201,162,39,0.1) 0%, transparent 70%)' }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
        {/* Decorative cross pattern */}
        <svg className="absolute right-0 top-0 h-full opacity-5" viewBox="0 0 400 600" fill="none">
          <line x1="200" y1="0" x2="200" y2="600" stroke="#c9a227" strokeWidth="1" />
          <line x1="0" y1="300" x2="400" y2="300" stroke="#c9a227" strokeWidth="1" />
          <circle cx="200" cy="300" r="100" stroke="#c9a227" strokeWidth="0.5" />
          <circle cx="200" cy="300" r="180" stroke="#c9a227" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-16 h-16 rounded-full border border-gold-500/40 flex items-center justify-center mx-auto mb-8"
          style={{ background: 'radial-gradient(circle, rgba(201,162,39,0.15), transparent)' }}
        >
          <Flame size={28} className="text-gold-400" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-10 bg-gold-500/50" />
            <span className="text-gold-500/80 text-xs tracking-[0.25em] uppercase font-body">Quarterly Revival</span>
            <div className="h-px w-10 bg-gold-500/50" />
          </div>
          <h2 className="font-display text-white text-4xl lg:text-5xl font-bold mb-2">
            The <span className="text-gold-gradient italic">Bethel</span> Prayer Movement
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-scripture text-white/70 text-xl italic leading-relaxed mt-6 mb-4 max-w-3xl mx-auto"
        >
          "And he called the name of that place Bethel: but the name of that city was called Luz at first."
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-body text-gold-500/70 text-sm tracking-wider mb-10"
        >
          — Genesis 28:19
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="font-body text-white/60 text-lg leading-relaxed max-w-2xl mx-auto mb-12"
        >
          Bethel Prayer Meetings are quarterly revival gatherings where believers come together in corporate prayer,
          worship, and intercession. These are sacred moments — encounters with God that transform cities and generations.
        </motion.p>

        {/* Features row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="flex flex-wrap justify-center gap-8 mb-12"
        >
          {['Corporate Prayer', 'Revival Fire', 'Spirit-filled Worship', 'Prophetic Ministry'].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-gold-500" />
              <span className="font-body text-white/70 text-sm">{item}</span>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="inline-block">
            <Link
              to="/bethel"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gold-500 text-navy-950 font-bold rounded-sm hover:bg-gold-400 transition-colors font-body text-sm tracking-wide"
            >
              View Bethel Gatherings
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
