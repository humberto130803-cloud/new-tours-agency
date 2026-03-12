import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight, FaGoogle } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

function StarRating({ stars }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <FaStar key={s} size={14} className={s <= stars ? 'text-[#FF6B00]' : 'text-white/20'} />
      ))}
    </div>
  )
}

export default function Reviews() {
  const [current, setCurrent] = useState(0)
  const reviews = siteConfig.reviews
  const prev = () => setCurrent((c) => (c - 1 + reviews.length) % reviews.length)
  const next = () => setCurrent((c) => (c + 1) % reviews.length)

  return (
    <section
      id="resenas"
      className="py-20 md:py-28 bg-[#0A0A1A] overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <FaGoogle className="text-[#FF6B00]" size={20} />
            <span className="text-[#FF6B00] text-sm font-bold tracking-widest uppercase">Reseñas de Google</span>
          </div>
          <h2
            className="text-5xl md:text-7xl font-bold text-white mt-2 leading-none"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            LO QUE DICEN
            <span className="text-[#FF6B00]"> NUESTROS</span>
            <br />CLIENTES
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <FaStar key={s} size={18} className={s <= 4 ? 'text-[#FF6B00]' : 'text-[#FF6B00]/40'} />
              ))}
            </div>
            <span className="text-white/60 text-sm">4.3 / 5 — 337 reseñas</span>
          </div>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.4 }}
              className="bg-[#1F2937] border border-white/10 rounded-3xl p-8 md:p-12 text-center"
            >
              <FaQuoteLeft className="text-[#FF6B00]/30 mx-auto mb-6" size={40} />
              <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-6 italic">
                "{reviews[current].text}"
              </p>
              <StarRating stars={reviews[current].stars} />
              <div className="text-white font-bold mt-3">{reviews[current].name}</div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-white/20 hover:border-[#FF6B00] hover:bg-[#FF6B00] flex items-center justify-center text-white transition-all"
            >
              <FaChevronLeft size={14} />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === current ? 'bg-[#FF6B00] w-6' : 'bg-white/30'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-white/20 hover:border-[#FF6B00] hover:bg-[#FF6B00] flex items-center justify-center text-white transition-all"
            >
              <FaChevronRight size={14} />
            </button>
          </div>
        </div>

        {/* All reviews grid (desktop) */}
        <div className="hidden md:grid grid-cols-3 gap-4 mt-12">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-[#111827] border border-white/5 rounded-xl p-4"
            >
              <StarRating stars={r.stars} />
              <p className="text-white/60 text-xs mt-2 leading-relaxed line-clamp-3">"{r.text}"</p>
              <div className="text-white/80 text-xs font-semibold mt-2">— {r.name}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
