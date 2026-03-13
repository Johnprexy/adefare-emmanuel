import { motion } from 'framer-motion'

export default function ScriptureBanner() {
  return (
    <section className="bg-gold-500 py-10 px-6 overflow-hidden relative">
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" viewBox="0 0 400 80" preserveAspectRatio="xMidYMid slice">
          <pattern id="cross-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <line x1="20" y1="5" x2="20" y2="35" stroke="#0d1e4a" strokeWidth="1.5" />
            <line x1="8" y1="18" x2="32" y2="18" stroke="#0d1e4a" strokeWidth="1.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#cross-pattern)" />
        </svg>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-4xl mx-auto text-center"
      >
        <p className="font-scripture text-navy-950 text-2xl md:text-3xl italic leading-relaxed font-medium">
          "And this continued for two years, so that all who dwelt in Asia heard the word of the Lord Jesus."
        </p>
        <p className="font-body text-navy-900/70 text-sm mt-3 tracking-widest uppercase">
          Acts 19:10 — The Vision Behind School of Tyrannus
        </p>
      </motion.div>
    </section>
  )
}
