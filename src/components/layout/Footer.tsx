import { Link } from 'react-router-dom'
import { Cross, Mail, Phone, MapPin, Facebook, Youtube, Instagram, Twitter } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-gold-500/20">
      {/* Top CTA Bar */}
      <div className="bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 py-4 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-display text-navy-950 font-bold text-lg">"And He shall be called Wonderful, Counsellor..." — Isaiah 9:6</p>
          <Link to="/give" className="px-6 py-2 bg-navy-950 text-gold-400 font-bold text-sm rounded-sm hover:bg-navy-900 transition-colors whitespace-nowrap">
            Partner With Us
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-full border-2 border-gold-500 flex items-center justify-center">
                <Cross size={16} className="text-gold-400" />
              </div>
              <div>
                <span className="font-display font-bold text-white text-lg leading-none block">Adefare Emmanuel</span>
                <span className="text-gold-500/70 text-xs tracking-widest uppercase">Ministries</span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed font-body mb-6">
              Raising a generation rooted in Christ through prayer, discipleship, evangelism, and the teaching of God's Word.
            </p>
            <div className="flex gap-4">
              {[Facebook, Youtube, Instagram, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-gold-500 hover:text-gold-400 transition-all">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Ministry Links */}
          <div>
            <h4 className="font-display text-gold-400 font-semibold mb-5 text-sm tracking-widest uppercase">Ministry</h4>
            <ul className="space-y-3">
              {[
                ['Bethel Prayer Meetings', '/bethel'],
                ['School of Tyrannus', '/school-of-tyrannus'],
                ['Evangelism & Missions', '/evangelism'],
                ['Campus Visitations', '/campus'],
                ['Media / Sermons', '/media'],
              ].map(([label, path]) => (
                <li key={path}>
                  <Link to={path} className="text-white/60 hover:text-gold-400 transition-colors text-sm font-body">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-gold-400 font-semibold mb-5 text-sm tracking-widest uppercase">Quick Links</h4>
            <ul className="space-y-3">
              {[
                ['About Pastor', '/about'],
                ['Upcoming Events', '/events'],
                ['Give / Partner', '/give'],
                ['Contact Us', '/contact'],
              ].map(([label, path]) => (
                <li key={path}>
                  <Link to={path} className="text-white/60 hover:text-gold-400 transition-colors text-sm font-body">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-gold-400 font-semibold mb-5 text-sm tracking-widest uppercase">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/60 text-sm font-body">
                <MapPin size={15} className="text-gold-500 mt-0.5 flex-shrink-0" />
                Lagos, Nigeria
              </li>
              <li className="flex items-center gap-3 text-white/60 text-sm font-body">
                <Mail size={15} className="text-gold-500 flex-shrink-0" />
                info@adafareemmanuel.org
              </li>
              <li className="flex items-center gap-3 text-white/60 text-sm font-body">
                <Phone size={15} className="text-gold-500 flex-shrink-0" />
                +234 800 000 0000
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-sm font-body">© {new Date().getFullYear()} Adefare Emmanuel Ministries. All rights reserved.</p>
          <p className="text-white/30 text-xs font-scripture italic">"For the earth shall be filled with the knowledge of the glory of the LORD" — Habakkuk 2:14</p>
        </div>
      </div>
    </footer>
  )
}
