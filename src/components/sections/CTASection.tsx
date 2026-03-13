import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Heart, Users, ArrowRight } from 'lucide-react'

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-ivory py-28 px-6">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(201,162,39,0.07) 0%, transparent 60%), radial-gradient(circle at 80% 50%, rgba(30,52,112,0.06) 0%, transparent 60%)'
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-10 bg-gold-500" />
            <span className="text-gold-600 text-xs tracking-[0.25em] uppercase font-body">Join the Mission</span>
            <div className="h-px w-10 bg-gold-500" />
          </div>

          <h2 className="font-display text-navy-900 text-4xl lg:text-5xl font-bold mb-5 leading-tight">
            Partner With This Ministry
          </h2>

          <p className="font-scripture text-navy-700/65 text-xl italic leading-relaxed mb-4 max-w-2xl mx-auto">
            "Now ye Philippians know also, that in the beginning of the gospel... no church communicated with me as concerning giving and receiving, but ye only."
          </p>
          <p className="font-body text-gold-600 text-sm mb-10">— Philippians 4:15</p>

          <p className="font-body text-navy-700/70 text-lg leading-relaxed max-w-2xl mx-auto mb-12">
            Every prayer, every seed sown, every support given advances the Kingdom. Partner with this ministry today and become a co-labourer in the harvest field.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/give"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gold-500 text-navy-950 font-bold rounded-sm hover:bg-gold-400 transition-colors font-body text-sm tracking-wide"
              >
                <Heart size={16} />
                Give / Partner
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/bethel"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-navy-900 text-navy-900 font-bold rounded-sm hover:bg-navy-900 hover:text-white transition-all font-body text-sm tracking-wide group"
              >
                <Users size={16} />
                Attend a Gathering
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
