import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Flame, Calendar, MapPin, Clock, Heart, Mail, Phone, Play, Headphones } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import { upcomingEvents, sermons } from '../data/ministry'

export function Bethel() {
  const bethelDates = [
    { quarter: 'Q1', date: 'March 28, 2025', theme: 'The Fire of God', location: 'Lagos, Nigeria', time: '6:00 PM' },
    { quarter: 'Q2', date: 'June 27, 2025', theme: 'Pour Out Your Spirit', location: 'Abuja, Nigeria', time: '6:00 PM' },
    { quarter: 'Q3', date: 'September 26, 2025', theme: 'Revival in the Land', location: 'Lagos, Nigeria', time: '6:00 PM' },
    { quarter: 'Q4', date: 'December 5, 2025', theme: 'Year-End Encounter', location: 'Port Harcourt', time: '5:00 PM' },
  ]

  return (
    <>
      <PageHero label="Quarterly Revival" title="Bethel Prayer" highlight="Meetings" subtitle="Where the fire of God descends and lives are forever transformed through corporate intercession and worship." />
      <section className="bg-ivory py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-scripture text-navy-700/60 text-2xl italic">"And he called the name of that place Bethel..."</p>
            <p className="text-gold-600 text-sm font-body mt-2">— Genesis 28:19</p>
            <p className="font-body text-navy-700/70 text-lg mt-6 max-w-2xl mx-auto leading-relaxed">
              Bethel is a sacred gathering — a quarterly appointment with God where believers come together in one accord, crying out for revival, healing, and the move of the Holy Spirit in our generation.
            </p>
          </div>
          <h3 className="font-display text-navy-900 text-3xl font-bold mb-8">2025 Gatherings</h3>
          <div className="space-y-5">
            {bethelDates.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white border border-gray-100 rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5 hover:border-gold-500/30 hover:shadow-md transition-all"
              >
                <div className="w-16 h-16 rounded-xl bg-navy-950 flex flex-col items-center justify-center flex-shrink-0">
                  <Flame size={20} className="text-gold-400" />
                  <span className="text-gold-400 text-xs font-bold mt-1">{b.quarter}</span>
                </div>
                <div className="flex-1">
                  <div className="font-display text-navy-900 text-xl font-semibold">{b.theme}</div>
                  <div className="flex flex-wrap gap-4 mt-2">
                    <span className="text-navy-700/60 text-sm font-body flex items-center gap-1"><Calendar size={13} className="text-gold-500" />{b.date}</span>
                    <span className="text-navy-700/60 text-sm font-body flex items-center gap-1"><Clock size={13} className="text-gold-500" />{b.time}</span>
                    <span className="text-navy-700/60 text-sm font-body flex items-center gap-1"><MapPin size={13} className="text-gold-500" />{b.location}</span>
                  </div>
                </div>
                <button className="px-5 py-2 bg-gold-500 text-navy-950 text-sm font-bold rounded-sm hover:bg-gold-400 transition-colors font-body whitespace-nowrap">
                  Register
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function Events() {
  return (
    <>
      <PageHero label="Calendar" title="Upcoming" highlight="Events" subtitle="Join us at our next gathering — Bethel meetings, discipleship sessions, campus outreaches, and more." />
      <section className="bg-ivory py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="space-y-5">
            {[...upcomingEvents, ...upcomingEvents].map((event, i) => (
              <motion.div
                key={`${event.id}-${i}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="bg-white border border-gray-100 rounded-xl p-6 flex flex-col sm:flex-row gap-5 items-start sm:items-center hover:shadow-md transition-all"
              >
                <div className="w-14 h-14 rounded-xl bg-navy-950 flex items-center justify-center flex-shrink-0">
                  <Calendar size={22} className="text-gold-400" />
                </div>
                <div className="flex-1">
                  <div className="font-display text-navy-900 text-xl font-semibold">{event.title}</div>
                  <div className="text-navy-700/60 text-sm font-body mt-1">{event.subtitle}</div>
                  <div className="flex flex-wrap gap-4 mt-2">
                    <span className="text-navy-700/50 text-xs font-body flex items-center gap-1"><Calendar size={12} className="text-gold-500" />{event.date} • {event.time}</span>
                    <span className="text-navy-700/50 text-xs font-body flex items-center gap-1"><MapPin size={12} className="text-gold-500" />{event.location}</span>
                  </div>
                </div>
                <button className="px-5 py-2 border border-navy-900 text-navy-900 text-sm font-bold rounded-sm hover:bg-navy-900 hover:text-white transition-all font-body whitespace-nowrap">
                  Register
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function Media() {
  return (
    <>
      <PageHero label="Sermons & Teachings" title="Media" highlight="Library" subtitle="Watch, listen, and grow in the Word — sermons, teachings, and audio messages available for free." />
      <section className="bg-ivory py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...sermons, ...sermons.slice(0, 3)].map((sermon, i) => (
              <motion.div
                key={`${sermon.id}-${i}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="bg-white border border-gray-100 rounded-xl p-6 hover:shadow-lg transition-all group cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: sermon.type === 'video' ? 'rgba(201,162,39,0.12)' : 'rgba(107,133,200,0.12)' }}>
                    {sermon.type === 'video' ? <Play size={18} className="text-gold-500" /> : <Headphones size={18} style={{ color: '#6b85c8' }} />}
                  </div>
                  <span className="text-navy-700/50 text-xs font-body">{sermon.duration}</span>
                </div>
                <div className="text-gold-600 text-xs uppercase tracking-wider font-body mb-2">{sermon.series}</div>
                <h3 className="font-display text-navy-900 text-xl font-semibold leading-snug mb-2 group-hover:text-gold-600 transition-colors">{sermon.title}</h3>
                <div className="text-navy-700/50 text-xs font-body">{sermon.date}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function Give() {
  return (
    <>
      <PageHero label="Support the Ministry" title="Give &" highlight="Partner" subtitle="Sow a seed into this ministry and become a co-labourer in the harvest field." />
      <section className="bg-ivory py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-scripture text-navy-700/60 text-2xl italic leading-relaxed">
              "Give, and it shall be given unto you; good measure, pressed down, and shaken together, and running over..."
            </p>
            <p className="text-gold-600 text-sm font-body mt-3">— Luke 6:38</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
            {['One-Time Gift', 'Monthly Partnership', 'Bethel Offering', 'Campus Missions Fund'].map((type, i) => (
              <motion.div
                key={type}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white border border-gray-100 rounded-xl p-6 hover:border-gold-500/30 hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-lg bg-gold-500/10 flex items-center justify-center mb-4 group-hover:bg-gold-500/20 transition-colors">
                  <Heart size={18} className="text-gold-500" />
                </div>
                <h3 className="font-display text-navy-900 text-xl font-semibold mb-2">{type}</h3>
                <p className="font-body text-navy-700/60 text-sm leading-relaxed">Support this specific area of the ministry with your generous gift.</p>
              </motion.div>
            ))}
          </div>

          <div className="bg-navy-950 rounded-2xl p-10 text-center border border-gold-500/20">
            <div className="text-gold-400 text-sm uppercase tracking-widest font-body mb-4">Bank Transfer Details</div>
            <div className="space-y-3 font-body text-white/70 text-base">
              <p><span className="text-white/50 text-sm">Bank:</span> <span className="text-white font-semibold">First Bank Nigeria</span></p>
              <p><span className="text-white/50 text-sm">Account Name:</span> <span className="text-white font-semibold">Adefare Emmanuel Ministries</span></p>
              <p><span className="text-white/50 text-sm">Account Number:</span> <span className="text-gold-400 font-bold tracking-widest">0000000000</span></p>
            </div>
            <p className="text-white/40 text-xs mt-6 font-body">Please send confirmation to info@adafareemmanuel.org after giving. God bless you.</p>
          </div>
        </div>
      </section>
    </>
  )
}

export function Contact() {
  return (
    <>
      <PageHero label="Reach Out" title="Get in" highlight="Touch" subtitle="We'd love to hear from you — for bookings, partnerships, prayer requests, or general enquiries." />
      <section className="bg-ivory py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="font-display text-navy-900 text-3xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-5">
                {[
                  { icon: Mail, label: 'Email', value: 'info@adafareemmanuel.org' },
                  { icon: Phone, label: 'Phone', value: '+234 800 000 0000' },
                  { icon: MapPin, label: 'Location', value: 'Lagos, Nigeria' },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-navy-900/8 flex items-center justify-center">
                      <Icon size={20} className="text-gold-500" />
                    </div>
                    <div>
                      <div className="font-body text-navy-700/60 text-xs uppercase tracking-wider">{label}</div>
                      <div className="font-body text-navy-900 font-semibold">{value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
              <h3 className="font-display text-navy-900 text-2xl font-bold mb-6">Send a Message</h3>
              <div className="space-y-4">
                {['Full Name', 'Email Address', 'Subject'].map((field) => (
                  <div key={field}>
                    <label className="font-body text-navy-700/70 text-sm mb-1.5 block">{field}</label>
                    <input
                      type="text"
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 font-body text-navy-900 text-sm focus:outline-none focus:border-gold-500 transition-colors"
                      placeholder={`Enter your ${field.toLowerCase()}`}
                    />
                  </div>
                ))}
                <div>
                  <label className="font-body text-navy-700/70 text-sm mb-1.5 block">Message</label>
                  <textarea
                    rows={4}
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 font-body text-navy-900 text-sm focus:outline-none focus:border-gold-500 transition-colors resize-none"
                    placeholder="Write your message..."
                  />
                </div>
                <button className="w-full py-3.5 bg-gold-500 text-navy-950 font-bold rounded-sm hover:bg-gold-400 transition-colors font-body text-sm tracking-wide">
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export function SchoolOfTyrannus() {
  return (
    <>
      <PageHero label="Discipleship Training" title="School of" highlight="Tyrannus" subtitle="Equipping believers with deep biblical knowledge, ministry skills, and the character of Christ." />
      <section className="bg-ivory py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-scripture text-navy-700/60 text-2xl italic">"...he withdrew from them and took the disciples with him, reasoning daily in the school of Tyrannus. And this continued for two years..."</p>
            <p className="text-gold-600 text-sm mt-3 font-body">— Acts 19:9–10</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {['Foundations of Faith', 'Prayer & Intercession', 'Evangelism Practicum', 'Church History', 'Leadership Development', 'Holy Spirit & Gifts', 'Biblical Hermeneutics', 'Ministry & Calling', 'Kingdom Economics'].map((module, i) => (
              <motion.div
                key={module}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="bg-white border border-gray-100 rounded-xl p-6 hover:border-gold-500/30 hover:shadow-md transition-all"
              >
                <div className="w-8 h-8 rounded-lg bg-navy-950 flex items-center justify-center mb-4">
                  <span className="text-gold-400 text-xs font-bold">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="font-display text-navy-900 font-semibold text-lg">{module}</h3>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-navy-950 text-white font-bold rounded-sm hover:bg-navy-800 transition-colors font-body text-sm">
              Apply for Enrollment
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export function Evangelism() {
  return (
    <>
      <PageHero label="Gospel Outreach" title="Evangelism &" highlight="Missions" subtitle="Taking the undiluted Gospel to every city, campus, and nation — no soul left unreached." />
      <section className="bg-ivory py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="font-scripture text-navy-700/60 text-2xl italic mb-3">"Go ye into all the world, and preach the gospel to every creature."</p>
          <p className="text-gold-600 text-sm mb-12 font-body">— Mark 16:15</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[{ label: 'Street Evangelism', desc: 'Taking the Word to the streets — one soul at a time.' }, { label: 'Gospel Crusades', desc: 'Large-scale outreaches with preaching and healing services.' }, { label: 'Community Outreach', desc: 'Loving communities through the Word and practical service.' }, { label: 'Cross-State Missions', desc: 'Strategic missions trips across Nigeria and beyond.' }].map((item, i) => (
              <motion.div key={item.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white border border-gray-100 rounded-xl p-6 hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-gold-600 font-bold font-body text-sm">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="font-display text-navy-900 font-semibold mb-2">{item.label}</h3>
                <p className="font-body text-navy-700/60 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function Campus() {
  return (
    <>
      <PageHero label="Student Outreach" title="Campus" highlight="Visitations" subtitle="Igniting revival in Nigeria's universities and raising the next generation of Kingdom leaders." />
      <section className="bg-ivory py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-body text-navy-700/70 text-lg leading-relaxed max-w-2xl mx-auto">The campuses of Nigeria are fertile ground for revival. Through strategic tertiary institution visitations, this ministry reaches students with the Gospel, disciples young believers, and raises campus leaders for the Kingdom.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {['University of Lagos', 'University of Ibadan', 'Obafemi Awolowo University', 'University of Benin', 'LASU', 'Covenant University'].map((school, i) => (
              <motion.div key={school} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="bg-white border border-gray-100 rounded-xl p-6 flex items-center gap-4 hover:shadow-md hover:border-gold-500/30 transition-all">
                <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-purple-500 font-bold text-sm font-body">{school[0]}</span>
                </div>
                <span className="font-display text-navy-900 font-semibold">{school}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
