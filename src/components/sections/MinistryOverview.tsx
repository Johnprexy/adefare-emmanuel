import { motion, type Variants } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Flame, BookOpen, Globe, GraduationCap, ArrowRight } from 'lucide-react'
import { ministryPillars } from '../../data/ministry'

const iconMap: Record<string, React.ElementType> = {
  flame: Flame,
  'book-open': BookOpen,
  globe: Globe,
  'graduation-cap': GraduationCap,
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' },
  }),
}

export default function MinistryOverview() {
  return (
    <section className="bg-ivory py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-gold-500" />
            <span className="text-gold-600 text-xs tracking-[0.25em] uppercase font-body">The Ministry</span>
            <div className="h-px w-10 bg-gold-500" />
          </div>
          <h2 className="font-display text-navy-900 text-4xl lg:text-5xl font-bold mb-4">
            Four Pillars of Purpose
          </h2>
          <p className="font-body text-navy-700/70 text-lg max-w-2xl mx-auto leading-relaxed">
            Each arm of this ministry exists to fulfil the Great Commission — reaching souls, discipling believers, and expanding God's Kingdom.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ministryPillars.map((pillar, i) => {
            const Icon = iconMap[pillar.icon]
            return (
              <motion.div
                key={pillar.id}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="group bg-white border border-gray-100 rounded-xl p-7 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${pillar.accent}18` }}
                >
                  <Icon size={22} style={{ color: pillar.accent }} />
                </div>

                {/* Gold accent line */}
                <div
                  className="h-0.5 w-8 rounded-full mb-5 transition-all duration-300 group-hover:w-14"
                  style={{ backgroundColor: pillar.accent }}
                />

                <h3 className="font-display text-navy-900 text-xl font-semibold mb-3 leading-snug">
                  {pillar.title}
                </h3>
                <p className="font-body text-navy-700/65 text-sm leading-relaxed flex-1">
                  {pillar.description}
                </p>

                <Link
                  to={pillar.link}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-body font-bold transition-all duration-200"
                  style={{ color: pillar.accent }}
                >
                  Learn More
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
