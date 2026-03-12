import { motion } from 'framer-motion'
import { FaWhatsapp, FaPlane } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function CTA() {
  return (
    <section
      className="py-20 relative overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* BG */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=1920&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-[#0A0A1A]/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#FF6B00]/20 to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <FaPlane className="text-[#FF6B00] mx-auto mb-4" size={40} />
          <h2
            className="text-5xl md:text-8xl font-bold text-white leading-none mb-6"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            ¿LISTO PARA
            <span className="text-[#FF6B00]"> VOLAR?</span>
          </h2>
          <p className="text-white/70 text-xl mb-10 max-w-2xl mx-auto">
            Contáctanos hoy y empieza a planificar las vacaciones de tus sueños. Pago en cuotas disponible.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#FF6B00] hover:bg-[#FF8C33] text-white px-10 py-5 rounded-full text-xl font-bold transition-all hover:scale-105 shadow-2xl shadow-[#FF6B00]/40"
            >
              <FaWhatsapp size={24} />
              ¡Reserva tu viaje ahora!
            </a>
            <a
              href={`tel:${siteConfig.phone1}`}
              className="flex items-center justify-center gap-3 border-2 border-white/30 hover:border-[#FF6B00] text-white px-10 py-5 rounded-full text-xl font-semibold transition-all hover:scale-105"
            >
              Llamar ahora
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
