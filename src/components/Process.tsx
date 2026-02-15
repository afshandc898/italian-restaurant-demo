import { motion } from 'framer-motion'
import { MapPin, Clock, Phone, Award, Heart, Star } from 'lucide-react'

export default function Process() {
  return (
    <section className="py-24 bg-[#FDF6E3]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-4 py-1 bg-[#722F37]/10 text-[#722F37] rounded-full text-sm font-medium mb-4 tracking-wide">
            VISIT US
          </span>
          <h2 className="font-['Cormorant_Garamond'] text-4xl md:text-5xl font-bold text-[#2C2C2C] mb-4">
            Find <span className="text-gold-gradient">Trattoria Milano</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            { icon: MapPin, title: 'Address', info: '45 Lygon Street', sub: 'Carlton VIC 3053' },
            { icon: Clock, title: 'Hours', info: 'Tue — Sun: 5pm — 11pm', sub: 'Closed Mondays' },
            { icon: Phone, title: 'Contact', info: '(03) 9347 3421', sub: 'reservations@trattoriamilano.com.au' },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-[#722F37]/10 rounded-2xl flex items-center justify-center">
                <item.icon className="w-8 h-8 text-[#722F37]" />
              </div>
              <h4 className="font-['Cormorant_Garamond'] text-xl font-bold text-[#2C2C2C] mb-1">
                {item.title}
              </h4>
              <p className="text-[#2C2C2C]">{item.info}</p>
              <p className="text-sm text-[#2C2C2C]/50">{item.sub}</p>
            </motion.div>
          ))}
        </div>

        {/* Map Placeholder */}
        <motion.div
          className="glass-elegant rounded-3xl overflow-hidden h-80 flex items-center justify-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-center">
            <MapPin className="w-16 h-16 text-[#722F37] mx-auto mb-4" />
            <p className="font-['Cormorant_Garamond'] text-2xl font-bold text-[#2C2C2C]">
              45 Lygon Street, Carlton
            </p>
            <p className="text-[#2C2C2C]/60 mt-2">In the heart of Melbourne's Little Italy</p>
            <motion.button
              className="mt-4 px-6 py-2 border border-[#722F37] text-[#722F37] rounded-full text-sm font-medium hover:bg-[#722F37] hover:text-white transition-all"
              whileHover={{ scale: 1.05 }}
            >
              Get Directions
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}