import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Code, Globe, Wine, Menu, X, Phone, Zap, Palette, Clock, CheckCircle, Star } from 'lucide-react'

function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  useEffect(() => { window.addEventListener('scroll', () => setIsScrolled(window.scrollY > 50), { passive: true }) }, [])
  return (
    <>
      <div className="demo-banner">✨ Demo by CrateWeb — Get Your Website <a href="https://crateweb.com.au">→</a></div>
      <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} className={`fixed top-[40px] left-0 right-0 z-50 transition-all ${isScrolled ? 'bg-[#722F37] shadow-lg py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#" className="flex items-center gap-2"><Code className="w-8 h-8 text-[#D4AF37]" /><span className="font-bold text-xl text-white">CrateWeb</span></a>
          <div className="hidden md:flex items-center gap-8">
            {['Services', 'Pricing', 'Contact'].map((item) => (<button key={item} onClick={() => document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })} className="text-white/80 hover:text-[#D4AF37] font-medium">{item}</button>))}
            <a href="tel:1800123456" className="bg-[#D4AF37] text-[#722F37] px-6 py-2.5 rounded-full font-semibold">Free Quote</a>
          </div>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden text-white">{isMobileMenuOpen ? <X /> : <Menu />}</button>
        </div>
      </motion.nav>
    </>
  )
}
const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-32 pb-20 bg-gradient-to-br from-[#722F37] via-[#8B3A44] to-[#4A1A21]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-[#D4AF37]/20 text-[#F4E4C1] px-4 py-2 rounded-full text-sm font-semibold mb-6"><Star className="w-4 h-4" /> Websites for Restaurants</div>
          <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">Elegant Websites for <span className="text-[#D4AF37]">Fine Dining</span></h1>
          <p className="text-lg text-white/80 mb-8">Professional web design that captures the sophistication of your restaurant. Reservation systems, menu displays, and stunning visuals.</p>
          <div className="flex flex-wrap gap-4">
            <a href="tel:1800123456" className="bg-[#D4AF37] text-[#722F37] px-8 py-4 rounded-full font-semibold text-lg">Get Free Quote</a>
            <button onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })} className="px-8 py-4 border-2 border-white/30 text-white rounded-full font-semibold hover:bg-white/10">View Pricing</button>
          </div>
          <div className="flex gap-8 mt-8 text-white/60 text-sm">
            <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#D4AF37]" /> Online Reservations</div>
            <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#D4AF37]" /> Menu Display</div>
            <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#D4AF37]" /> Mobile Optimized</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Services() {
  const services = [
    { icon: Palette, title: 'Luxury Design', desc: 'Elegant design that reflects your restaurant\'s atmosphere' },
    { icon: Clock, title: 'Reservations', desc: 'Integrated booking system for table reservations' },
    { icon: Globe, title: 'Menu Display', desc: 'Beautiful, easy-to-update digital menus' },
    { icon: Zap, title: 'Fast & Reliable', desc: 'Optimized hosting that never goes down' },
  ]
  return (
    <section id="services" className="py-24 bg-[#FDF8F3]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16"><span className="text-[#722F37] font-semibold">WEB DESIGN FOR RESTAURANTS</span><h2 className="text-4xl font-bold text-[#722F37] mt-4">Everything You Need</h2></div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div key={service.title} className="bg-white rounded-2xl p-6 shadow-lg" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <div className="w-14 h-14 bg-[#722F37]/10 rounded-xl flex items-center justify-center mb-4"><service.icon className="w-7 h-7 text-[#722F37]" /></div>
              <h3 className="text-xl font-bold text-[#722F37] mb-2">{service.title}</h3>
              <p className="text-[#8B3A44]">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Pricing() {
  const plans = [
    { name: 'Essential', price: '$600', features: ['1-page elegant site', 'Mobile responsive', 'Contact form', 'Google Maps', 'Social links'] },
    { name: 'Premium', price: '$1,500', popular: true, features: ['Up to 5 pages', 'Online reservations', 'Menu page with PDF', 'Photo gallery', 'SEO optimization', '6 months support'] },
    { name: 'Platinum', price: '$2,800', features: ['Unlimited pages', 'Custom reservation system', 'Private dining pages', 'Events calendar', 'Speed optimization', '12 months support'] },
  ]
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16"><span className="text-[#722F37] font-semibold">RESTAURANT WEBSITES</span><h2 className="text-4xl font-bold text-[#722F37] mt-4">Pricing Packages</h2></div>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div key={plan.name} className={`rounded-2xl p-8 ${plan.popular ? 'bg-[#722F37] text-white' : 'bg-[#FDF8F3] border border-[#E8D5C4]'}`} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              {plan.popular && <span className="bg-[#D4AF37] text-[#722F37] text-xs font-bold px-3 py-1 rounded-full">POPULAR</span>}
              <h3 className={`text-xl font-bold mt-4 ${plan.popular ? '' : 'text-[#722F37]'}`}>{plan.name}</h3>
              <p className={`text-4xl font-bold mt-2 ${plan.popular ? '' : 'text-[#722F37]'}`}>{plan.price}</p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (<li key={f} className="flex items-center gap-2"><CheckCircle className={`w-5 h-5 ${plan.popular ? 'text-[#D4AF37]' : 'text-[#722F37]'}`} /> <span className={plan.popular ? '' : 'text-[#8B3A44]'}>{f}</span></li>))}
              </ul>
              <button className={`w-full mt-8 py-3 rounded-full font-semibold ${plan.popular ? 'bg-[#D4AF37] text-[#722F37]' : 'bg-[#722F37] text-white'}`}>Get Started</button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [submitted, setSubmitted] = useState(false)
  return (
    <section id="contact" className="py-24 bg-[#722F37]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="text-white">
            <h2 className="text-4xl font-bold mb-6">Get Your Restaurant Online</h2>
            <p className="text-white/80 mb-8">Free consultation and quote. Let's create something beautiful together.</p>
            <div className="flex items-center gap-4"><Phone className="w-6 h-6 text-[#D4AF37]" /><div><p className="text-white/60 text-sm">Call us</p><p className="text-xl font-bold">1800 123 456</p></div></div>
          </div>
          <div className="bg-white rounded-2xl p-8">
            {submitted ? <div className="text-center py-12"><CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" /><h3 className="text-2xl font-bold text-[#722F37]">Request Sent!</h3></div> : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }} className="space-y-4">
                <input type="text" placeholder="Restaurant Name" className="w-full px-4 py-3 border rounded-xl" required />
                <input type="text" placeholder="Your Name" className="w-full px-4 py-3 border rounded-xl" required />
                <input type="tel" placeholder="Phone" className="w-full px-4 py-3 border rounded-xl" required />
                <button type="submit" className="w-full py-4 bg-[#722F37] text-white rounded-xl font-semibold">Get Free Quote</button>
                <p className="text-xs text-center text-gray-400">Demo form — routes to hello@crateweb.com.au</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main><Hero /><Services /><Pricing /><Contact /></main>
      <footer className="bg-[#4A1A21] text-white py-8 text-center">
        <p>© 2024 CrateWeb — Websites for Restaurants</p>
      </footer>
    </div>
  )
}

export default App