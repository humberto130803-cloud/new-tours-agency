import { motion } from 'framer-motion'
import { FaShieldAlt, FaPhone, FaGlobe, FaCreditCard } from 'react-icons/fa'

const items = [
  { icon: FaShieldAlt, text: 'Agencia de confianza en Panamá' },
  { icon: FaPhone, text: 'Atención 100% virtual' },
  { icon: FaGlobe, text: 'Más de 20 destinos disponibles' },
  { icon: FaCreditCard, text: 'Pago en cuotas disponible' },
]

export default function TrustBar() {
  return (
    <section className="bg-[#FF6B00] py-4">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-6 md:gap-12">
          {items.map(({ icon: Icon, text }, i) => (
            <motion.div
              key={text}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex items-center gap-2 text-white"
            >
              <Icon className="flex-shrink-0" size={16} />
              <span className="text-sm font-semibold whitespace-nowrap">{text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
