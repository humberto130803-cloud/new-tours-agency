import { motion } from 'framer-motion'
import { FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaInstagram, FaFacebook } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Contact() {
  return (
    <section id="contacto" className="py-20 md:py-28 bg-[#111827]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#FF6B00] text-sm font-bold tracking-widest uppercase">Contacto</span>
          <h2
            className="text-5xl md:text-7xl font-bold text-white mt-2 leading-none"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            HABLEMOS
            <span className="text-[#FF6B00]"> HOY</span>
          </h2>
          <p className="text-white/60 mt-4 max-w-xl mx-auto text-lg">
            Estamos listos para ayudarte a planificar el viaje de tus sueños.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            {/* WhatsApp CTA - big */}
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-5 bg-[#25D366] hover:bg-[#20bd5a] rounded-2xl p-6 transition-all hover:scale-[1.02] group"
            >
              <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                <FaWhatsapp className="text-white" size={28} />
              </div>
              <div>
                <div className="text-white font-bold text-lg">WhatsApp</div>
                <div className="text-white/80 text-sm">Respuesta rápida — escríbenos ahora</div>
                <div className="text-white/60 text-xs mt-0.5">+507 6169-6044</div>
              </div>
            </a>

            {/* Other contacts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={`tel:${siteConfig.phone1}`}
                className="flex items-center gap-4 bg-[#1F2937] rounded-xl p-4 hover:bg-[#374151] transition-colors"
              >
                <FaPhone className="text-[#FF6B00]" size={18} />
                <div>
                  <div className="text-white/60 text-xs">Teléfono 1</div>
                  <div className="text-white font-semibold text-sm">{siteConfig.phone1}</div>
                </div>
              </a>
              <a
                href={`tel:${siteConfig.phone2}`}
                className="flex items-center gap-4 bg-[#1F2937] rounded-xl p-4 hover:bg-[#374151] transition-colors"
              >
                <FaPhone className="text-[#FF6B00]" size={18} />
                <div>
                  <div className="text-white/60 text-xs">Teléfono 2</div>
                  <div className="text-white font-semibold text-sm">{siteConfig.phone2}</div>
                </div>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-4 bg-[#1F2937] rounded-xl p-4 hover:bg-[#374151] transition-colors"
              >
                <FaEnvelope className="text-[#FF6B00]" size={18} />
                <div>
                  <div className="text-white/60 text-xs">Email</div>
                  <div className="text-white font-semibold text-xs truncate">{siteConfig.email}</div>
                </div>
              </a>
              <div className="flex items-center gap-4 bg-[#1F2937] rounded-xl p-4">
                <FaMapMarkerAlt className="text-[#FF6B00] flex-shrink-0" size={18} />
                <div>
                  <div className="text-white/60 text-xs">Dirección</div>
                  <div className="text-white font-semibold text-xs leading-relaxed">{siteConfig.address}</div>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-[#1F2937] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <FaClock className="text-[#FF6B00]" size={18} />
                <h3 className="text-white font-bold">Horarios de Atención</h3>
              </div>
              <div className="space-y-2">
                {siteConfig.hours.map((h) => (
                  <div key={h.day} className="flex justify-between items-center text-sm">
                    <span className="text-white/60">{h.day}</span>
                    <span className={`font-semibold ${h.time === 'Cerrado' ? 'text-red-400' : 'text-white'}`}>
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-4">
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white px-5 py-3 rounded-xl font-semibold text-sm transition-all hover:scale-105"
              >
                <FaInstagram size={18} />
                @newtoursagency
              </a>
              <a
                href={siteConfig.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#1877F2] text-white px-5 py-3 rounded-xl font-semibold text-sm transition-all hover:scale-105"
              >
                <FaFacebook size={18} />
                Facebook
              </a>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl overflow-hidden border border-white/10 min-h-[400px]"
          >
            <iframe
              title="Ubicación New Tours Agency"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.3!2d-79.5!3d8.99!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca8b8c8c8c8c8%3A0x0!2sOficentro+del+Este%2C+Av.+Centenario%2C+Panama!5e0!3m2!1ses!2spa!4v1710000000000!5m2!1ses!2spa"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
