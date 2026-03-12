import { motion } from 'framer-motion'
import { FaPlane, FaShip, FaSuitcase, FaMapMarkedAlt, FaLaptop, FaCreditCard } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

const iconMap = {
  FaPlane, FaShip, FaSuitcase, FaMapMarkedAlt, FaLaptop, FaCreditCard,
}

export default function Services() {
  return (
    <section id="servicios" className="py-20 md:py-28 bg-[#111827]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#FF6B00] text-sm font-bold tracking-widest uppercase">Nuestros Servicios</span>
          <h2
            className="text-5xl md:text-7xl font-bold text-white mt-2 leading-none"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            TODO LO QUE
            <span className="text-[#FF6B00]"> NECESITAS</span>
          </h2>
          <p className="text-white/60 mt-4 max-w-xl mx-auto text-lg">
            Desde paquetes familiares hasta cruceros de lujo — te tenemos cubierto.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon]
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-[#1F2937] hover:bg-[#FF6B00] border border-white/5 hover:border-[#FF6B00] rounded-2xl p-6 transition-all duration-300 cursor-default"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#FF6B00]/10 group-hover:bg-white/20 flex items-center justify-center transition-colors">
                    <Icon className="text-[#FF6B00] group-hover:text-white transition-colors" size={22} />
                  </div>
                  <h3 className="text-white font-bold text-lg leading-tight">{service.title}</h3>
                </div>
                <p className="text-white/60 group-hover:text-white/90 text-sm leading-relaxed transition-colors">
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
