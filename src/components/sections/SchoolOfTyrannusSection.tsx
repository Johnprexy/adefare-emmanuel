import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { BookOpen, ArrowRight, CheckCircle } from 'lucide-react'

const features = [
  'Biblical foundations & sound doctrine',
  'Leadership formation & character building',
  'Ministry gifts activation',
  'Evangelism & discipleship skills',
  'Prayer & spiritual warfare training',
  'Kingdom economics & stewardship',
]

export default function SchoolOfTyrannusSection() {
  return (
    <section className="bg-ivory py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: decorative card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative bg-navy-950 rounded-2xl overflow-hidden p-10 border border-gold-500/20">
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-5">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1" fill="#c9a227" />
                  </pattern>
                  <rect width="100%" height="100%" fill="url(#dots)" />
                </svg>
              </div>

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-gold-500/20 flex items-center justify-center">
                    <BookOpen size={20} className="text-gold-400" />
                  </div>
                  <span className="text-gold-400 text-xs tracking-widest uppercase font-body">Acts 19:9–10</span>
                </div>

                <blockquote className="font-scripture text-white text-xl italic leading-relaxed mb-6">
                  "But when some were hardened and spoke evil of the Way before the congregation, he withdrew from them and took the disciples with him, reasoning daily in the school of Tyrannus."
                </blockquote>

                <div className="h-px w-16 bg-gold-500/40 mb-6" />

                <p className="font-body text-white/60 text-sm leading-relaxed">
                  Just as Paul reasoned daily in the school of Tyrannus for two years — causing the Word of God to grow mightily — this training platform is dedicated to raising disciples who will turn their world right-side up.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-4">
                  {[
                    { num: '2+', label: 'Years of Training' },
                    { num: '12', label: 'Modules' },
                    { num: '500+', label: 'Alumni' },
                    { num: '100%', label: 'Spirit-Led' },
                  ].map((s) => (
                    <div key={s.label} className="bg-white/5 rounded-lg p-4 border border-white/10">
                      <div className="font-display text-gold-400 text-2xl font-bold">{s.num}</div>
                      <div className="font-body text-white/50 text-xs mt-1">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating accent */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-xl bg-gold-500/10 border border-gold-500/20 -z-10" />
            <div className="absolute -top-4 -left-4 w-16 h-16 rounded-full bg-navy-900/50 border border-white/10 -z-10" />
          </motion.div>

          {/* Right: text content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-gold-500" />
              <span className="text-gold-600 text-xs tracking-[0.25em] uppercase font-body">Discipleship Training</span>
            </div>

            <h2 className="font-display text-navy-900 text-4xl lg:text-5xl font-bold mb-5 leading-tight">
              School of <span className="italic text-gold-gradient">Tyrannus</span>
            </h2>

            <p className="font-body text-navy-700/70 text-lg leading-relaxed mb-8">
              A systematic, Spirit-led training platform designed to equip believers with deep biblical knowledge, practical ministry skills, and the character of Christ — transforming ordinary believers into extraordinary Kingdom ambassadors.
            </p>

            <div className="space-y-3 mb-10">
              {features.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <CheckCircle size={17} className="text-gold-500 mt-0.5 flex-shrink-0" />
                  <span className="font-body text-navy-700/80 text-sm">{feature}</span>
                </div>
              ))}
            </div>

            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-block">
              <Link
                to="/school-of-tyrannus"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-navy-900 text-white font-bold rounded-sm hover:bg-navy-800 transition-colors font-body text-sm tracking-wide group"
              >
                Learn More
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
