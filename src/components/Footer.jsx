import { FaInstagram, FaFacebook, FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Footer() {
  return (
    <footer className="bg-[#050510] border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <img src="/logo.jpg" alt="New Tours Agency" className="h-14 w-auto object-contain mb-4" />
            <p className="text-white/50 text-sm leading-relaxed max-w-sm mb-6">
              Tu agencia de confianza en Panamá. Paquetes nacionales e internacionales, cruceros, tours organizados y asesoría personalizada. Porque viajar es vivir.
            </p>
            <div className="flex gap-3">
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
              >
                <FaInstagram size={16} />
              </a>
              <a
                href={siteConfig.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#1877F2] rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
              >
                <FaFacebook size={16} />
              </a>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#25D366] rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
              >
                <FaWhatsapp size={16} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-widest">Servicios</h4>
            <ul className="space-y-2 text-white/50 text-sm">
              {['Paquetes Internacionales', 'Cruceros', 'Paquetes Familiares', 'Tours Organizados', 'Atención Virtual', 'Pago en Cuotas'].map((s) => (
                <li key={s}>
                  <a href="#servicios" className="hover:text-[#FF6B00] transition-colors">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-widest">Contacto</h4>
            <ul className="space-y-3 text-white/50 text-sm">
              <li className="flex items-start gap-2">
                <FaPhone className="text-[#FF6B00] mt-0.5 flex-shrink-0" size={12} />
                <div>
                  <div>{siteConfig.phone1}</div>
                  <div>{siteConfig.phone2}</div>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <FaEnvelope className="text-[#FF6B00] mt-0.5 flex-shrink-0" size={12} />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-[#FF6B00] transition-colors break-all">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <FaMapMarkerAlt className="text-[#FF6B00] mt-0.5 flex-shrink-0" size={12} />
                <span>{siteConfig.address}</span>
              </li>
            </ul>
            <div className="mt-4 pt-4 border-t border-white/10">
              <div className="text-white/50 text-xs space-y-1">
                {siteConfig.hours.map((h) => (
                  <div key={h.day} className="flex justify-between gap-4">
                    <span>{h.day}</span>
                    <span className={h.time === 'Cerrado' ? 'text-red-400/60' : 'text-white/70'}>{h.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/30">
          <span>© {new Date().getFullYear()} New Tours Agency. Todos los derechos reservados.</span>
          <span>
            Desarrollado por{' '}
            <a href="https://axiomsais.org" target="_blank" rel="noopener noreferrer" className="text-[#FF6B00]/70 hover:text-[#FF6B00] transition-colors">
              Axiom Software &amp; AI Solutions
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
