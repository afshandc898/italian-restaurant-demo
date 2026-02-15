import { useState } from 'react'
import { motion } from 'framer-motion'
import { Globe, MapPin, QrCode, UtensilsCrossed, ArrowRight, Check } from 'lucide-react'

const Services = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const scrollToContact = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })

  const services = [
    {
      icon: QrCode,
      title: 'QR Menu',
      description: 'Digital menu with multi-language support. Perfect for diverse Melbourne diners.',
      price: '$700',
      features: ['Multi-language support', 'Unlimited updates', 'Table cards', 'Wine pairings'],
      color: 'from-red-500 to-rose-500',
    },
    {
      icon: Globe,
      title: 'Website',
      description: 'Elegant website with reservations, gallery, and online presence.',
      price: '$1,200',
      features: ['Reservation system', 'Photo gallery', 'Mobile-optimized', 'SEO included'],
      color: 'from-blue-500 to-indigo-500',
    },
    {
      icon: MapPin,
      title: 'Google Business',
      description: 'Dominate local search for Italian restaurants in Melbourne.',
      price: '$299/mo',
      features: ['Profile optimization', 'Daily posts', 'Review responses', 'Menu integration'],
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: UtensilsCrossed,
      title: 'Complete Package',
      description: 'Full digital presence for your restaurant.',
      price: '$1,500',
      features: ['QR menu', 'Full website', 'GBP management', 'Booking system'],
      color: 'from-purple-500 to-violet-500',
    },
  ]

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="inline-block px-4 py-2 bg-red-100 text-red-800 text-sm font-semibold rounded-full mb-4">
            Services for Restaurants
          </motion.span>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-4xl md:text-5xl font-bold text-[#1E3A8A] mb-6">
            Fill Your <span className="text-gradient">Tables</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div key={service.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}
              onMouseEnter={() => setHoveredIndex(index)} onMouseLeave={() => setHoveredIndex(null)}
              className={`bg-white rounded-3xl p-8 border-2 transition-all duration-300 ${hoveredIndex === index ? 'border-red-500 shadow-xl' : 'border-slate-100'}`}>
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6`}>
                <service.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#1E3A8A] mb-3">{service.title}</h3>
              <p className="text-slate-600 mb-4 text-sm">{service.description}</p>
              <div className="mb-4"><span className="text-2xl font-bold text-red-600">{service.price}</span></div>
              <ul className="space-y-2 mb-6">
                {service.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-slate-600"><Check className="w-4 h-4 text-red-500" />{f}</li>
                ))}
              </ul>
              <button onClick={scrollToContact} className="w-full py-3 rounded-xl font-semibold bg-red-100 text-red-800 hover:bg-red-200 transition-all">
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
