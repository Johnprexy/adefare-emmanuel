import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { GraduationCap, ArrowRight } from 'lucide-react'

const campuses = [
  { name: 'University of Lagos', abbr: 'UNILAG', state: 'Lagos' },
  { name: 'University of Ibadan', abbr: 'UI', state: 'Oyo' },
  { name: 'Obafemi Awolowo University', abbr: 'OAU', state: 'Osun' },
  { name: 'University of Benin', abbr: 'UNIBEN', state: 'Edo' },
  { name: 'Lagos State University', abbr: 'LASU', state: 'Lagos' },
  { name: 'Covenant University', abbr: 'CU', state: 'Ogun' },
  { name: 'Federal University of Technology', abbr: 'FUTA', state: 'Ondo' },
  { name: 'University of Nigeria', abbr: 'UNN', state: 'Enugu' },
]

export default function CampusSection() {
  return (
    <section className="bg-white py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Campus grid */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="grid grid-cols-2 gap-3">
              {campuses.map((campus, i) => (
                <motion.div
                  key={campus.abbr}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.5 }}
                  whileHover={{ y: -3 }}
                  className="bg-ivory border border-gray-100 rounded-xl p-4 hover:border-purple-200 hover:shadow-sm transition-all duration-300"
                >
                  <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center mb-2">
                    <span className="text-purple-600 font-bold font-body text-xs">{campus.abbr[0]}</span>
                  </div>
                  <div className="font-display text-navy-900 font-semibold text-sm leading-tight">{campus.abbr}</div>
                  <div className="font-body text-navy-700/50 text-xs mt-0.5">{campus.state} State</div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-4 p-4 bg-purple-500/5 border border-purple-200/40 rounded-xl flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-full bg-purple-500/15 flex items-center justify-center flex-shrink-0">
                <span className="text-purple-600 text-sm font-bold">+</span>
              </div>
              <span className="font-body text-navy-700/70 text-sm">And many more campuses across Nigeria...</span>
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-gold-500" />
              <span className="text-gold-600 text-xs tracking-[0.25em] uppercase font-body">Youth & Campus</span>
            </div>

            <h2 className="font-display text-navy-900 text-4xl lg:text-5xl font-bold mb-5 leading-tight">
              Reaching the{' '}
              <span className="italic text-gold-gradient">Next Generation</span>
            </h2>

            <p className="font-scripture text-navy-700/60 text-xl italic leading-relaxed mb-3">
              "Remember now thy Creator in the days of thy youth..."
            </p>
            <p className="font-body text-gold-600 text-sm mb-8">— Ecclesiastes 12:1</p>

            <p className="font-body text-navy-700/70 text-lg leading-relaxed mb-8">
              The campuses of Nigeria are the mission field of this generation. Through strategic university visitations,
              we are reaching students with the Gospel, igniting revival in fellowship groups, and raising up the next
              generation of Kingdom leaders, preachers, and ministers.
            </p>

            <div className="flex items-center gap-4 p-5 bg-purple-500/5 rounded-xl border border-purple-200/40 mb-8">
              <GraduationCap size={28} className="text-purple-500 flex-shrink-0" />
              <div>
                <div className="font-display text-navy-900 font-semibold">50+ Campuses Visited</div>
                <div className="font-body text-navy-700/60 text-sm mt-0.5">Across 15 Nigerian states and counting</div>
              </div>
            </div>

            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-block">
              <Link
                to="/campus"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-navy-900 text-white font-bold rounded-sm hover:bg-navy-800 transition-colors font-body text-sm tracking-wide group"
              >
                Campus Ministry
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
