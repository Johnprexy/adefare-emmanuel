import { motion } from 'framer-motion'
import PageHero from '../components/ui/PageHero'

export default function About() {
  return (
    <>
      <PageHero
        label="The Minister"
        title="About"
        highlight="Adefare Emmanuel"
        subtitle="A servant of the Most High God, called to raise a generation rooted in Christ."
      />

      <section className="bg-ivory py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden border border-gold-500/30 shadow-2xl">
                <img
                  src="/adefare.png"
                  alt="Adefare Emmanuel"
                  className="w-full object-cover"
                  style={{ maxHeight: '600px', objectPosition: 'top' }}
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-navy-950 border border-gold-500/30 rounded-xl px-6 py-4">
                <div className="font-display text-white font-semibold">Adefare Emmanuel</div>
                <div className="text-gold-400 text-xs tracking-wider uppercase mt-1">Minister of the Gospel</div>
              </div>
            </motion.div>

            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-10 bg-gold-500" />
                <span className="text-gold-600 text-xs tracking-[0.25em] uppercase font-body">His Story</span>
              </div>
              <h2 className="font-display text-navy-900 text-4xl font-bold mb-6">
                Called. Consecrated. Commissioned.
              </h2>
              <div className="space-y-5 font-body text-navy-700/75 text-base leading-relaxed">
                <p>
                  Adefare Emmanuel is a minister of the Gospel, a teacher of the Word, and a passionate
                  advocate for revival in this generation. His life and ministry are defined by an unwavering
                  commitment to prayer, discipleship, and the advancement of God's Kingdom.
                </p>
                <p>
                  Called at a young age to minister the undiluted Gospel, he has dedicated his life to raising
                  believers who are rooted in Christ — equipped not just with head knowledge, but with the
                  fire of the Holy Spirit and the character of Jesus.
                </p>
                <p>
                  Through the Bethel Prayer Movement, the School of Tyrannus, evangelism outreaches, and
                  campus visitations, his ministry has touched thousands of lives across Nigeria and beyond —
                  and the journey is only just beginning.
                </p>
                <p className="font-scripture italic text-navy-700/60 text-xl">
                  "And he went into the synagogue, and spake boldly for the space of three months, disputing and
                  persuading the things concerning the kingdom of God." — Acts 19:8
                </p>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4">
                {[
                  { label: 'Ministry Focus', value: 'Prayer & Discipleship' },
                  { label: 'Base', value: 'Lagos, Nigeria' },
                  { label: 'Ministry Platform', value: 'Bethel / Tyrannus' },
                  { label: 'Vision', value: 'Nations for Christ' },
                ].map((item) => (
                  <div key={item.label} className="bg-white border border-gray-100 rounded-xl p-5">
                    <div className="text-gold-600 text-xs uppercase tracking-wider font-body mb-1">{item.label}</div>
                    <div className="font-display text-navy-900 font-semibold">{item.value}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
