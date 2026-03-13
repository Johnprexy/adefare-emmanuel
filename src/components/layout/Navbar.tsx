import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Cross } from 'lucide-react'
import { navLinks } from '../../data/ministry'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location])

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-navy-950/95 backdrop-blur-md border-b border-gold-500/20 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-full border-2 border-gold-500 flex items-center justify-center group-hover:bg-gold-500/20 transition-colors">
              <Cross size={14} className="text-gold-400" />
            </div>
            <div>
              <span className="font-display font-bold text-white text-lg leading-none block">Adefare Emmanuel</span>
              <span className="text-gold-500/80 text-xs tracking-widest uppercase">Ministries</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.slice(0, 8).map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 text-sm transition-all duration-200 font-body relative group ${
                  location.pathname === link.path
                    ? 'text-gold-400'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {link.label}
                <span className={`absolute bottom-0 left-3 right-3 h-px bg-gold-500 transition-transform duration-200 origin-left ${
                  location.pathname === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`} />
              </Link>
            ))}
            <Link
              to="/give"
              className="ml-4 px-5 py-2 bg-gold-500 text-navy-950 text-sm font-bold rounded-sm hover:bg-gold-400 transition-colors font-body"
            >
              Give / Partner
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-navy-950 lg:hidden flex flex-col pt-24 px-8"
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`py-4 text-xl font-display border-b border-white/10 transition-colors ${
                    location.pathname === link.path ? 'text-gold-400' : 'text-white hover:text-gold-300'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-8">
              <Link
                to="/give"
                className="block w-full text-center px-6 py-3 bg-gold-500 text-navy-950 font-bold rounded-sm text-lg"
              >
                Give / Partner
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
