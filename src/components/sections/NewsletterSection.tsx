import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, CheckCircle } from 'lucide-react'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) {
      setSubmitted(true)
    }
  }

  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-navy-950 rounded-2xl p-12 text-center relative overflow-hidden border border-gold-500/20"
        >
          {/* Subtle background accent */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at top, rgba(201,162,39,0.08) 0%, transparent 60%)' }}
          />

          <div className="relative z-10">
            <div className="w-14 h-14 rounded-full border border-gold-500/40 bg-gold-500/10 flex items-center justify-center mx-auto mb-6">
              <Mail size={24} className="text-gold-400" />
            </div>

            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-gold-500/50" />
              <span className="text-gold-400/70 text-xs tracking-[0.25em] uppercase font-body">Stay Connected</span>
              <div className="h-px w-8 bg-gold-500/50" />
            </div>

            <h2 className="font-display text-white text-3xl md:text-4xl font-bold mb-3">
              Join the Revival Community
            </h2>
            <p className="font-body text-white/60 text-base leading-relaxed mb-8 max-w-lg mx-auto">
              Get updates on Bethel gatherings, School of Tyrannus modules, evangelism reports, and new messages from the Word — straight to your inbox.
            </p>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="flex-1 px-5 py-3.5 rounded-sm bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-gold-500/60 font-body text-sm transition-colors"
                />
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  className="px-6 py-3.5 bg-gold-500 text-navy-950 font-bold rounded-sm hover:bg-gold-400 transition-colors font-body text-sm tracking-wide whitespace-nowrap"
                >
                  Subscribe
                </motion.button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center justify-center gap-3 text-gold-400"
              >
                <CheckCircle size={22} />
                <span className="font-display text-xl font-semibold">You're connected! Welcome to the family.</span>
              </motion.div>
            )}

            <p className="text-white/30 text-xs font-body mt-5">
              No spam. Unsubscribe anytime. We value your inbox.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
