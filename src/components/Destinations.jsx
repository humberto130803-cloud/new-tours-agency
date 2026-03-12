import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

const allDestinations = [
  { name: 'Buenos Aires', country: 'Argentina', image: '/google_photo_1.jpg' },
  { name: 'Cartagena', country: 'Colombia', image: '/google_photo_2.jpg' },
  { name: 'Madrid', country: 'España', image: '/google_photo_3.jpg' },
  { name: 'Costa Rica', country: 'Centroamérica', image: '/google_photo_4.jpg' },
  { name: 'Guatemala', country: 'Centroamérica', image: '/google_photo_5.jpg' },
  { name: 'Chile', country: 'Sudamérica', image: '/google_photo_6.jpg' },
  { name: 'Cruceros', country: 'Internacional', image: '/google_photo_7.jpg' },
  { name: 'Destinos Especiales', country: 'Exclusivos', image: '/google_photo_8.jpg' },
]

export default function Destinations() {
  return (
    <section
      id="destinos"
      className="py-20 md:py-28 bg-[#0A0A1A] overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#FF6B00] text-sm font-bold tracking-widest uppercase">Destinos</span>
          <h2
            className="text-5xl md:text-7xl font-bold text-white mt-2 leading-none"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            EXPLORA EL
            <span className="text-[#FF6B00]"> MUNDO</span>
          </h2>
          <p className="text-white/60 mt-4 max-w-xl mx-auto text-lg">
            Descubre los destinos más increíbles con nuestros paquetes personalizados.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {allDestinations.map((dest, i) => (
            <motion.a
              key={dest.name}
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-2xl aspect-[3/4] cursor-pointer"
            >
              <img
                src={dest.image}
                alt={dest.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                onError={(e) => {
                  e.target.src = `https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80`
                }}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[#FF6B00]/0 group-hover:bg-[#FF6B00]/30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <div className="flex items-center gap-2 bg-white text-[#FF6B00] px-4 py-2 rounded-full font-bold text-sm">
                  <FaWhatsapp />
                  Consultar
                </div>
              </div>
              {/* Text */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="text-[#FF6B00] text-xs font-bold tracking-widest uppercase mb-1">{dest.country}</div>
                <div className="text-white font-bold text-lg leading-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                  {dest.name}
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#FF6B00] hover:bg-[#FF8C33] text-white px-8 py-4 rounded-full text-lg font-bold transition-all hover:scale-105 shadow-xl shadow-[#FF6B00]/30"
          >
            <FaWhatsapp size={20} />
            ¡Ver todos los destinos por WhatsApp!
          </a>
        </motion.div>
      </div>
    </section>
  )
}
