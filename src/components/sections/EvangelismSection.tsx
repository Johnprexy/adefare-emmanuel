import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Globe, Users, MapPin, ArrowRight } from 'lucide-react'

const stats = [
  { icon: Globe, value: '20+', label: 'Cities Reached' },
  { icon: Users, value: '5000+', label: 'Souls Won' },
  { icon: MapPin, value: '10+', label: 'States Covered' },
]

export default function EvangelismSection() {
  return (
    <section className="bg-white py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-gold-500" />
              <span className="text-gold-600 text-xs tracking-[0.25em] uppercase font-body">Missions & Outreach</span>
            </div>

            <h2 className="font-display text-navy-900 text-4xl lg:text-5xl font-bold mb-5 leading-tight">
              Evangelism &<br />
              <span className="italic text-gold-gradient">Missions</span>
            </h2>

            <p className="font-scripture text-navy-700/60 text-xl italic leading-relaxed mb-3">
              "How then shall they call on him in whom they have not believed? and how shall they believe in him of whom they have not heard?"
            </p>
            <p className="font-body text-gold-600 text-sm mb-8">— Romans 10:14</p>

            <p className="font-body text-navy-700/70 text-lg leading-relaxed mb-10">
              From street evangelism to crusades, from community outreach to cross-state missions — this ministry is committed to taking the undiluted Gospel everywhere. No soul left unreached. No city left untouched.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mb-10">
              {stats.map(({ icon: Icon, value, label }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-navy-900/5 flex items-center justify-center">
                    <Icon size={18} className="text-gold-600" />
                  </div>
                  <div>
                    <div className="font-display text-navy-900 text-xl font-bold">{value}</div>
                    <div className="font-body text-navy-700/60 text-xs">{label}</div>
                  </div>
                </div>
              ))}
            </div>

            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-block">
              <Link
                to="/evangelism"
                className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-navy-900 text-navy-900 font-bold rounded-sm hover:bg-navy-900 hover:text-white transition-all font-body text-sm tracking-wide group"
              >
                Our Missions Work
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Map-like decorative element */}
            <div className="bg-navy-950 rounded-2xl p-10 relative overflow-hidden" style={{ minHeight: '420px' }}>
              <div className="absolute inset-0 opacity-10">
                <svg width="100%" height="100%" viewBox="0 0 600 420" xmlns="http://www.w3.org/2000/svg">
                  {/* Simplified Africa outline approximation */}
                  <path
                    d="M200 60 L260 50 L310 70 L340 120 L360 180 L380 250 L360 320 L320 370 L280 390 L240 380 L200 350 L170 300 L160 240 L150 180 L160 120 Z"
                    fill="none"
                    stroke="#c9a227"
                    strokeWidth="1.5"
                    strokeDasharray="5 8"
                  />
                  {/* Dots for cities */}
                  {[[300,140],[270,200],[310,260],[240,180],[350,200]].map(([cx, cy], i) => (
                    <g key={i}>
                      <circle cx={cx} cy={cy} r="6" fill="#c9a227" fillOpacity="0.3" />
                      <circle cx={cx} cy={cy} r="3" fill="#c9a227" />
                      <circle cx={cx} cy={cy} r="12" fill="#c9a227" fillOpacity="0.1">
                        <animate attributeName="r" from="3" to="18" dur="3s" repeatCount="indefinite" />
                        <animate attributeName="fill-opacity" from="0.4" to="0" dur="3s" repeatCount="indefinite" />
                      </circle>
                    </g>
                  ))}
                </svg>
              </div>

              <div className="relative z-10 flex flex-col justify-between h-full" style={{ minHeight: '360px' }}>
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Globe size={18} className="text-gold-400" />
                    <span className="text-gold-400 text-xs tracking-widest uppercase font-body">Gospel Footprint</span>
                  </div>
                  <h3 className="font-display text-white text-3xl font-bold mb-3">
                    Reaching the Nations
                  </h3>
                  <p className="font-body text-white/60 text-sm leading-relaxed max-w-xs">
                    From Lagos to the ends of the earth — the Great Commission drives every step.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-8">
                  {['Street Evangelism', 'Gospel Crusades', 'Community Outreach', 'Cross-State Missions'].map((item) => (
                    <div key={item} className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold-500 flex-shrink-0" />
                      <span className="text-white/70 text-xs font-body">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
