import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Adaeze Nwosu',
    role: 'Bethel Attendee, Lagos',
    text: 'The Bethel Prayer Meeting completely changed my prayer life. I came broken and left with a fresh fire for God. The atmosphere of worship and intercession is unlike anything I have ever experienced.',
  },
  {
    id: 2,
    name: 'Samuel Adeyemi',
    role: 'School of Tyrannus Graduate',
    text: 'The School of Tyrannus gave me a biblical framework I never had. My understanding of Scripture, discipleship, and ministry was transformed. I now lead a cell group of 30 people — all because of what I received here.',
  },
  {
    id: 3,
    name: 'Chidinma Okafor',
    role: 'Campus Fellowship Leader, UNILAG',
    text: 'Pastor Adefare visited our campus during a very dry season. The Word he ministered sparked a revival that is still burning today. Students gave their lives to Christ en masse. We are forever grateful.',
  },
  {
    id: 4,
    name: 'Emeka Obi',
    role: 'Partner, Abuja',
    text: 'I have been a ministry partner for two years. Sowing into this ministry is one of the best decisions I have made. I see the fruit — souls saved, believers trained, campuses touched. The work is real.',
  },
]

export default function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(1)

  const paginate = (dir: number) => {
    setDirection(dir)
    setActive((prev) => (prev + dir + testimonials.length) % testimonials.length)
  }

  useEffect(() => {
    const timer = setInterval(() => paginate(1), 6000)
    return () => clearInterval(timer)
  }, [active])

  return (
    <section className="bg-navy-950 py-28 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px]"
          style={{ background: 'radial-gradient(ellipse, rgba(201,162,39,0.07) 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-gold-500/50" />
            <span className="text-gold-400/70 text-xs tracking-[0.25em] uppercase font-body">Changed Lives</span>
            <div className="h-px w-10 bg-gold-500/50" />
          </div>
          <h2 className="font-display text-white text-4xl font-bold">Testimonies of Grace</h2>
        </motion.div>

        {/* Testimonial carousel */}
        <div className="relative">
          <div className="absolute -top-4 left-0 opacity-20">
            <Quote size={64} className="text-gold-400" />
          </div>

          <div className="relative overflow-hidden min-h-[220px] flex items-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={active}
                custom={direction}
                initial={{ opacity: 0, x: direction * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -60 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="w-full text-center px-4 md:px-16"
              >
                <p className="font-scripture text-white/80 text-xl md:text-2xl italic leading-relaxed mb-8">
                  "{testimonials[active].text}"
                </p>
                <div className="flex items-center justify-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold-500/20 border border-gold-500/40 flex items-center justify-center">
                    <span className="text-gold-400 font-display font-bold text-sm">
                      {testimonials[active].name[0]}
                    </span>
                  </div>
                  <div className="text-left">
                    <div className="font-display text-white font-semibold">{testimonials[active].name}</div>
                    <div className="font-body text-white/50 text-xs">{testimonials[active].role}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-10">
            <button
              onClick={() => paginate(-1)}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-gold-500 hover:text-gold-400 transition-all"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > active ? 1 : -1); setActive(i) }}
                  className={`transition-all duration-300 rounded-full ${
                    i === active ? 'w-6 h-2 bg-gold-500' : 'w-2 h-2 bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => paginate(1)}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-gold-500 hover:text-gold-400 transition-all"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
