import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  return (
    <section id="contact" className="py-24 bg-[#FDF6E3]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-4 py-1 bg-[#722F37]/10 text-[#722F37] rounded-full text-sm font-medium mb-4 tracking-wide">
            CONTACT
          </span>
          <h2 className="font-['Cormorant_Garamond'] text-4xl md:text-5xl font-bold text-[#2C2C2C] mb-4">
            Get in <span className="text-gold-gradient">Touch</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="glass-elegant rounded-3xl p-8">
              {isSubmitted ? (
                <motion.div className="text-center py-12" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <div className="w-20 h-20 bg-[#6B7B3C]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Send className="w-10 h-10 text-[#6B7B3C]" />
                  </div>
                  <h3 className="font-['Cormorant_Garamond'] text-2xl font-bold text-[#2C2C2C] mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-[#2C2C2C]/60">We'll respond within 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-[#2C2C2C] mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="input-elegant w-full px-4 py-3 rounded-xl"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#2C2C2C] mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="input-elegant w-full px-4 py-3 rounded-xl"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#2C2C2C] mb-2">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      rows={4}
                      className="input-elegant w-full px-4 py-3 rounded-xl resize-none"
                      placeholder="How can we help?"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-gold w-full py-4 text-white rounded-full font-semibold flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.02 }}
                  >
                    {isSubmitting ? 'Sending...' : <><Send className="w-5 h-5" /> Send Message</>}
                  </motion.button>
                  <p className="text-xs text-center text-[#2C2C2C]/40">
                    Demo form — messages route to hello@crateweb.com.au
                  </p>
                </form>
              )}
            </div>
          </motion.div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {[
              { icon: MapPin, title: 'Visit Us', info: '45 Lygon Street, Carlton VIC 3053' },
              { icon: Phone, title: 'Call Us', info: '(03) 9347 3421' },
              { icon: Mail, title: 'Email Us', info: 'info@trattoriamilano.com.au' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                className="glass-elegant rounded-2xl p-6 flex items-center gap-4 card-elegant"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-12 h-12 bg-[#722F37]/10 rounded-xl flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-[#722F37]" />
                </div>
                <div>
                  <p className="text-sm text-[#2C2C2C]/50">{item.title}</p>
                  <p className="font-medium text-[#2C2C2C]">{item.info}</p>
                </div>
              </motion.div>
            ))}

            <div className="glass-elegant rounded-2xl p-6">
              <p className="text-sm text-[#2C2C2C]/50 mb-4">Follow Us</p>
              <div className="flex gap-4">
                {[Instagram, Facebook].map((Icon, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    className="w-12 h-12 bg-[#722F37]/10 rounded-xl flex items-center justify-center hover:bg-[#722F37] group transition-colors"
                    whileHover={{ scale: 1.1 }}
                  >
                    <Icon className="w-5 h-5 text-[#722F37] group-hover:text-white" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}