import { motion } from 'framer-motion'
import { Award, Heart, Star, ChefHat } from 'lucide-react'

export default function About() {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-[#722F37]/5 to-[#FDF6E3]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1 bg-[#722F37]/10 text-[#722F37] rounded-full text-sm font-medium mb-6 tracking-wide">
              OUR STORY
            </span>
            
            <h2 className="font-['Cormorant_Garamond'] text-4xl md:text-5xl font-bold text-[#2C2C2C] mb-6">
              A Legacy of <span className="text-gold-gradient">Italian</span> Tradition
            </h2>

            <div className="space-y-4 text-[#2C2C2C]/70 leading-relaxed">
              <p>
                Founded in 2008 by Chef Marco Rossi, Trattoria Milano brings the authentic 
                flavours of Northern Italy to Melbourne. Our recipes have been passed down 
                through three generations of the Rossi family, each dish carrying the warmth 
                of an Italian grandmother's kitchen.
              </p>
              <p>
                We believe that great food starts with exceptional ingredients. That's why 
                we source the finest Victorian produce and import specialty items directly 
                from Italy—San Marzano tomatoes, Parmigiano-Reggiano aged 24 months, and 
                extra virgin olive oil from our family estate in Tuscany.
              </p>
              <p>
                Every evening, we welcome guests not just as customers, but as famiglia. 
                Whether you're celebrating a milestone or simply enjoying a Tuesday night 
                out, we promise an experience that transports you straight to Milan.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-[#D4AF37]/20">
              {[
                { value: '15+', label: 'Years' },
                { value: '50K+', label: 'Happy Diners' },
                { value: '4.8', label: 'Rating' },
              ].map((stat) => (
                <motion.div key={stat.label} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                  <p className="text-3xl font-['Cormorant_Garamond'] font-bold text-[#722F37]">{stat.value}</p>
                  <p className="text-sm text-[#2C2C2C]/60">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 gap-6"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {[
              { icon: ChefHat, title: 'Chef Marco Rossi', role: 'Executive Chef', desc: 'Born in Milan, trained at Alma' },
              { icon: Award, title: 'Michelin Guide', role: 'Selected', desc: 'Featured 2019-2024' },
              { icon: Heart, title: 'Family Recipes', role: 'Generations', desc: 'Traditional techniques' },
              { icon: Star, title: 'Award Winning', role: 'AGFG 2 Hats', desc: 'Since 2018' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                className="glass-elegant rounded-2xl p-6 text-center card-elegant"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <item.icon className="w-10 h-10 text-[#722F37] mx-auto mb-3" />
                <h4 className="font-['Cormorant_Garamond'] text-lg font-bold text-[#2C2C2C]">{item.title}</h4>
                <p className="text-[#D4AF37] text-sm font-medium">{item.role}</p>
                <p className="text-xs text-[#2C2C2C]/50 mt-1">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}