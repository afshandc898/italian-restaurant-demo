import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, Users, Wine, Check } from 'lucide-react'

export default function Pricing() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    occasion: '',
    requests: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const timeSlots = [
    '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  return (
    <section id="reservations" className="py-24 bg-gradient-to-b from-[#FDF6E3] to-[#722F37]/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-4 py-1 bg-[#722F37]/10 text-[#722F37] rounded-full text-sm font-medium mb-4 tracking-wide">
            RESERVATIONS
          </span>
          <h2 className="font-['Cormorant_Garamond'] text-4xl md:text-5xl lg:text-6xl font-bold text-[#2C2C2C] mb-4">
            Book Your <span className="text-gold-gradient">Table</span>
          </h2>
          <p className="text-[#2C2C2C]/60 max-w-2xl mx-auto">
            Reserve your spot for an unforgettable dining experience. For parties larger than 8, please contact us directly.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Reservation Form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="glass-elegant rounded-3xl p-8 md:p-10 shadow-xl">
              {isSubmitted ? (
                <motion.div
                  className="text-center py-12"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <div className="w-20 h-20 bg-[#6B7B3C]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10 text-[#6B7B3C]" />
                  </div>
                  <h3 className="font-['Cormorant_Garamond'] text-3xl font-bold text-[#2C2C2C] mb-2">
                    Reservation Confirmed!
                  </h3>
                  <p className="text-[#2C2C2C]/60">
                    We've sent a confirmation to your email. We look forward to welcoming you.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-[#2C2C2C] mb-2">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="input-elegant w-full px-4 py-3 rounded-xl"
                        placeholder="John Smith"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#2C2C2C] mb-2">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="input-elegant w-full px-4 py-3 rounded-xl"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-[#2C2C2C] mb-2">Date</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#722F37]/50" />
                        <input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          required
                          className="input-elegant w-full pl-10 pr-4 py-3 rounded-xl"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#2C2C2C] mb-2">Time</label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#722F37]/50" />
                        <select
                          name="time"
                          value={formData.time}
                          onChange={handleChange}
                          required
                          className="input-elegant w-full pl-10 pr-4 py-3 rounded-xl appearance-none cursor-pointer"
                        >
                          <option value="">Select time</option>
                          {timeSlots.map((time) => (
                            <option key={time} value={time}>{time}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#2C2C2C] mb-2">Guests</label>
                      <div className="relative">
                        <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#722F37]/50" />
                        <select
                          name="guests"
                          value={formData.guests}
                          onChange={handleChange}
                          className="input-elegant w-full pl-10 pr-4 py-3 rounded-xl appearance-none cursor-pointer"
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                            <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#2C2C2C] mb-2">Occasion (Optional)</label>
                    <select
                      name="occasion"
                      value={formData.occasion}
                      onChange={handleChange}
                      className="input-elegant w-full px-4 py-3 rounded-xl appearance-none cursor-pointer"
                    >
                      <option value="">Select occasion</option>
                      <option value="birthday">Birthday</option>
                      <option value="anniversary">Anniversary</option>
                      <option value="business">Business Dinner</option>
                      <option value="date">Date Night</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#2C2C2C] mb-2">Special Requests</label>
                    <textarea
                      name="requests"
                      value={formData.requests}
                      onChange={handleChange}
                      rows={3}
                      className="input-elegant w-full px-4 py-3 rounded-xl resize-none"
                      placeholder="Dietary requirements, seating preferences, etc."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-gold w-full py-4 text-white rounded-full font-semibold disabled:opacity-70"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {isSubmitting ? 'Confirming...' : 'Confirm Reservation'}
                  </motion.button>

                  <p className="text-xs text-center text-[#2C2C2C]/40">
                    Demo reservation form — routes to hello@crateweb.com.au
                  </p>
                </form>
              )}
            </div>
          </motion.div>

          {/* Info Cards */}
          <motion.div
            className="lg:col-span-2 space-y-6"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="glass-elegant rounded-2xl p-6">
              <Wine className="w-8 h-8 text-[#722F37] mb-4" />
              <h4 className="font-['Cormorant_Garamond'] text-xl font-bold text-[#2C2C2C] mb-2">
                Wine Pairing Experience
              </h4>
              <p className="text-sm text-[#2C2C2C]/60">
                Enhance your meal with our sommelier's curated wine selections. 
                Add a tasting flight for $45 per person.
              </p>
            </div>

            <div className="glass-elegant rounded-2xl p-6">
              <h4 className="font-['Cormorant_Garamond'] text-xl font-bold text-[#2C2C2C] mb-4">
                Private Dining
              </h4>
              <p className="text-sm text-[#2C2C2C]/60 mb-4">
                Host your special event in our private dining room. 
                Accommodates up to 20 guests with a customized menu.
              </p>
              <button className="text-[#722F37] font-medium hover:underline">
                Enquire about private dining →
              </button>
            </div>

            <div className="glass-elegant rounded-2xl p-6">
              <h4 className="font-['Cormorant_Garamond'] text-xl font-bold text-[#2C2C2C] mb-2">
                Cancellation Policy
              </h4>
              <p className="text-sm text-[#2C2C2C]/60">
                We understand plans change. Please provide 24 hours notice 
                for cancellations to avoid a $50 per person fee.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}