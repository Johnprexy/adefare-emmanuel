import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Cross, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="min-h-screen bg-hero-gradient flex items-center justify-center px-6 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <pattern id="g404" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#c9a227" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#g404)" />
        </svg>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 text-center"
      >
        <div className="w-16 h-16 rounded-full border-2 border-gold-500/40 flex items-center justify-center mx-auto mb-8">
          <Cross size={24} className="text-gold-400" />
        </div>

        <div className="font-display text-gold-400 text-8xl font-bold mb-4 opacity-30">404</div>
        <h1 className="font-display text-white text-4xl font-bold mb-4">Page Not Found</h1>
        <p className="font-body text-white/60 text-lg mb-10 max-w-md mx-auto leading-relaxed">
          This page doesn't exist, but God's Word never fails. Let us take you back home.
        </p>

        <p className="font-scripture text-white/40 italic text-lg mb-10">
          "I am the way, the truth, and the life." — John 14:6
        </p>

        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-gold-500 text-navy-950 font-bold rounded-sm hover:bg-gold-400 transition-colors font-body text-sm"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </motion.div>
      </motion.div>
    </section>
  )
}
