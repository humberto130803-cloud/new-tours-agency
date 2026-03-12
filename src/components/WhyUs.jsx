import { motion } from 'framer-motion'
import { FaStar, FaInstagram, FaLaptop, FaAward, FaCheckCircle } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

const benefits = [
  { icon: FaCheckCircle, text: 'Atención personalizada con la Sra. Ana y su equipo experto' },
  { icon: FaCheckCircle, text: 'Pago en cuotas para cruceros y paquetes seleccionados' },
  { icon: FaCheckCircle, text: 'Coordinación y reservas 100% virtuales — sin salir de casa' },
  { icon: FaCheckCircle, text: 'Amplia cobertura: más de 20 destinos internacionales' },
  { icon: FaCheckCircle, text: '337+ clientes satisfechos con calificación 4.3/5 en Google' },
]

export default function WhyUs() {
  return (
    <section
      className="py-20 md:py-28 relative overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* BG */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-[#0A0A1A]/88" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Left — stats */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[#FF6B00] text-sm font-bold tracking-widest uppercase">¿Por qué elegirnos?</span>
            <h2
              className="text-5xl md:text-7xl font-bold text-white mt-2 mb-8 leading-none"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              VIAJA CON
              <span className="text-[#FF6B00]"> CONFIANZA</span>
            </h2>

            <div className="grid grid-cols-2 gap-4 mb-10">
              {[
                { icon: FaStar, stat: '4.3★', label: 'Calificación Google' },
                { icon: FaInstagram, stat: '24K', label: 'Seguidores Instagram' },
                { icon: FaAward, stat: '337+', label: 'Reseñas positivas' },
                { icon: FaLaptop, stat: '100%', label: 'Atención virtual' },
              ].map(({ icon: Icon, stat, label }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-[#1F2937]/80 rounded-2xl p-5 border border-white/10"
                >
                  <Icon className="text-[#FF6B00] mb-2" size={20} />
                  <div className="text-3xl font-bold text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                    {stat}
                  </div>
                  <div className="text-white/60 text-sm">{label}</div>
                </motion.div>
              ))}
            </div>

            <motion.a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="inline-flex items-center gap-3 bg-[#FF6B00] hover:bg-[#FF8C33] text-white px-8 py-4 rounded-full text-lg font-bold transition-all hover:scale-105"
            >
              Hablar con un asesor
            </motion.a>
          </motion.div>

          {/* Right — benefits */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            {benefits.map((b, i) => (
              <motion.div
                key={b.text}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-4 bg-[#1F2937]/60 border border-white/10 rounded-xl p-4"
              >
                <b.icon className="text-[#FF6B00] flex-shrink-0 mt-0.5" size={18} />
                <span className="text-white/80 text-sm leading-relaxed">{b.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
