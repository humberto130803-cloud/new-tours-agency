export const siteConfig = {
  name: 'New Tours Agency',
  tagline: 'Tu Agencia de Viajes en Panamá',
  description: 'Paquetes nacionales e internacionales, cruceros, tours y asesoría personalizada.',
  address: 'Oficentro del Este, Av. Centenario, Panamá, Provincia de Panamá',
  phone1: '6856-6598',
  phone2: '320-2198',
  whatsapp: 'https://wa.me/50761696044?text=Hola%2C%20me%20interesa%20información%20sobre%20paquetes%20de%20viaje',
  email: 'info@newtoursagency.com',
  instagram: 'https://instagram.com/newtoursagency',
  facebook: 'https://facebook.com/NewtoursPanama',
  googleReviews: 337,
  googleRating: 4.3,
  instagramFollowers: '24K',

  hours: [
    { day: 'Lunes – Viernes', time: '8:00 a.m. – 5:00 p.m.' },
    { day: 'Sábado', time: '8:00 a.m. – 1:00 p.m.' },
    { day: 'Domingo', time: 'Cerrado' },
  ],

  services: [
    {
      icon: 'FaPlane',
      title: 'Paquetes Internacionales',
      description: 'Viaja a Argentina, Colombia, España, Costa Rica, Chile, Guatemala y más destinos soñados.',
    },
    {
      icon: 'FaShip',
      title: 'Cruceros',
      description: 'Cruceros con opción de pago en cuotas. Navega el mundo con comodidad y estilo.',
    },
    {
      icon: 'FaSuitcase',
      title: 'Paquetes Familiares',
      description: 'Vacaciones familiares sin complicaciones. Coordinamos todo para que solo disfrutes.',
    },
    {
      icon: 'FaMapMarkedAlt',
      title: 'Tours Organizados',
      description: 'Tours nacionales e internacionales con guías expertos y experiencias únicas.',
    },
    {
      icon: 'FaLaptop',
      title: 'Atención 100% Virtual',
      description: 'Reserva desde donde estés. Coordinación y asesoría completamente online.',
    },
    {
      icon: 'FaCreditCard',
      title: 'Pago en Cuotas',
      description: 'Financia tu viaje con planes de pago flexibles. Viajar nunca fue tan accesible.',
    },
  ],

  destinations: [
    { name: 'Buenos Aires', country: 'Argentina', image: '/post_1.jpg' },
    { name: 'Cartagena', country: 'Colombia', image: '/post_2.jpg' },
    { name: 'Madrid', country: 'España', image: '/post_3.jpg' },
    { name: 'Costa Rica', country: 'Centroamérica', image: '/post_4.jpg' },
    { name: 'Guatemala', country: 'Centroamérica', image: '/post_5.jpg' },
    { name: 'Chile', country: 'Sudamérica', image: '/post_6.jpg' },
  ],

  whyUs: [
    { stat: '337+', label: 'Reseñas en Google', icon: 'FaStar' },
    { stat: '24K', label: 'Seguidores en Instagram', icon: 'FaInstagram' },
    { stat: '100%', label: 'Atención Virtual', icon: 'FaLaptop' },
    { stat: '4.3★', label: 'Calificación Promedio', icon: 'FaAward' },
  ],

  reviews: [
    {
      name: 'Catherine Barsallo',
      stars: 5,
      text: 'Los dos cruceros que he ido los he trabajado con esta agencia. Tiene opciones de pagar en cuotas y la atención puede ser full virtual. Siempre agradecida con la súper atención de la Sra. Ana.',
    },
    {
      name: 'Eira Beaufond',
      stars: 5,
      text: 'Han sido de mucha ayuda. Nos han apoyado pacientemente con la información solicitada para tomar decisiones de viaje.',
    },
    {
      name: 'Edwin Vásquez',
      stars: 5,
      text: 'Excelente factor humano, comprometidos con las vacaciones de sus clientes.',
    },
    {
      name: 'Diva Consuelo Ortega de De Gracia',
      stars: 5,
      text: 'Excelente servicio, rápido, personal muy dedicado.',
    },
    {
      name: 'Eric Iglesias',
      stars: 5,
      text: 'Agencia integral donde podrás encontrar de todo.',
    },
    {
      name: 'HELOISA MALAGA',
      stars: 4,
      text: 'Los contacté a través de internet. En seguida nos organizaron un tour. Rapidez y seriedad.',
    },
  ],

  promos: [
    {
      tag: '¡OFERTA FLASH!',
      title: 'New Tours Sale',
      description: 'Descuentos especiales en Buenos Aires, Guatemala, Chile y Colombia.',
      image: '/post_11.jpg',
    },
    {
      tag: 'DESTINOS IMPERDIBLES',
      title: '3 Destinos para Viajar desde Panamá',
      description: 'Cartagena, Costa Rica y Madrid — paquetes especiales disponibles.',
      image: '/post_10.jpg',
    },
  ],
}
