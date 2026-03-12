import { motion } from 'framer-motion'
import { FaWhatsapp, FaFire } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Promo() {
  return (
    <section className="py-20 bg-[#111827] overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#FF6B00] text-sm font-bold tracking-widest uppercase flex items-center justify-center gap-2">
            <FaFire /> Promociones Especiales
          </span>
          <h2
            className="text-5xl md:text-7xl font-bold text-white mt-2 leading-none"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            OFERTAS
            <span className="text-[#FF6B00]"> IMPERDIBLES</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {siteConfig.promos.map((promo, i) => (
            <motion.div
              key={promo.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative overflow-hidden rounded-3xl"
            >
              <img
                src={promo.image}
                alt={promo.title}
                className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
                onError={(e) => {
                  e.target.src = `https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80`
                }}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="inline-block bg-[#FF6B00] text-white text-xs font-bold px-3 py-1 rounded-full tracking-widest uppercase mb-3">
                  {promo.tag}
                </span>
                <h3 className="text-white text-2xl font-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                  {promo.title}
                </h3>
                <p className="text-white/70 text-sm mb-4">{promo.description}</p>
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#FF6B00] hover:bg-[#FF8C33] text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all hover:scale-105"
                >
                  <FaWhatsapp />
                  Consultar oferta
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
