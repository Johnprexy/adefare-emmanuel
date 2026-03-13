import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Calendar, Clock, MapPin, Play, Headphones, ArrowRight } from 'lucide-react'
import { upcomingEvents, sermons } from '../../data/ministry'

const typeColors: Record<string, string> = {
  bethel: '#e8c84a',
  school: '#6b85c8',
  campus: '#a78bfa',
}

export function EventsSection() {
  return (
    <section className="bg-ivory py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12"
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-px w-10 bg-gold-500" />
              <span className="text-gold-600 text-xs tracking-[0.25em] uppercase font-body">What's Coming</span>
            </div>
            <h2 className="font-display text-navy-900 text-4xl font-bold">Upcoming Events</h2>
          </div>
          <Link to="/events" className="text-gold-600 text-sm font-bold font-body flex items-center gap-1 mt-4 sm:mt-0 hover:text-gold-500 transition-colors">
            View All Events <ArrowRight size={14} />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {upcomingEvents.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              {/* Color accent bar */}
              <div className="h-1" style={{ backgroundColor: typeColors[event.type] || '#c9a227' }} />
              <div className="p-6">
                <div
                  className="inline-block px-3 py-1 rounded-full text-xs font-body font-bold mb-4 uppercase tracking-wider"
                  style={{
                    color: typeColors[event.type],
                    backgroundColor: `${typeColors[event.type]}18`,
                  }}
                >
                  {event.type === 'bethel' ? 'Bethel' : event.type === 'school' ? 'School of Tyrannus' : 'Campus'}
                </div>

                <h3 className="font-display text-navy-900 text-xl font-semibold mb-1">{event.title}</h3>
                <p className="font-body text-navy-700/60 text-sm mb-5">{event.subtitle}</p>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-navy-700/70 text-sm font-body">
                    <Calendar size={14} className="text-gold-500" />
                    {event.date}
                  </div>
                  <div className="flex items-center gap-2 text-navy-700/70 text-sm font-body">
                    <Clock size={14} className="text-gold-500" />
                    {event.time}
                  </div>
                  <div className="flex items-center gap-2 text-navy-700/70 text-sm font-body">
                    <MapPin size={14} className="text-gold-500" />
                    {event.location}
                  </div>
                </div>

                <Link
                  to="/events"
                  className="mt-6 w-full block text-center py-2.5 border border-navy-900/20 text-navy-900 text-sm font-bold font-body rounded hover:bg-navy-900 hover:text-white transition-all"
                >
                  Register Now
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function SermonsSection() {
  return (
    <section className="bg-navy-950 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12"
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-px w-10 bg-gold-500/60" />
              <span className="text-gold-400/80 text-xs tracking-[0.25em] uppercase font-body">Word & Worship</span>
            </div>
            <h2 className="font-display text-white text-4xl font-bold">Latest Messages</h2>
          </div>
          <Link to="/media" className="text-gold-400 text-sm font-bold font-body flex items-center gap-1 mt-4 sm:mt-0 hover:text-gold-300 transition-colors">
            All Sermons <ArrowRight size={14} />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {sermons.map((sermon, i) => (
            <motion.div
              key={sermon.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-gold-500/30 hover:bg-white/8 transition-all duration-300 cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: sermon.type === 'video' ? 'rgba(201,162,39,0.15)' : 'rgba(107,133,200,0.15)' }}
                >
                  {sermon.type === 'video'
                    ? <Play size={16} className="text-gold-400" />
                    : <Headphones size={16} style={{ color: '#6b85c8' }} />
                  }
                </div>
                <span className="text-white/40 text-xs font-body">{sermon.duration}</span>
              </div>

              <div className="text-gold-500/70 text-xs uppercase tracking-wider font-body mb-2">{sermon.series}</div>
              <h3 className="font-display text-white text-lg font-semibold leading-snug mb-2 group-hover:text-gold-300 transition-colors">
                {sermon.title}
              </h3>
              <div className="text-white/40 text-xs font-body">{sermon.date}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
