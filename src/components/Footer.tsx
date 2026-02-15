import { UtensilsCrossed, Mail, MapPin, Instagram, Facebook, ArrowUp } from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  const currentYear = new Date().getFullYear()
  return (
    <footer className="bg-red-900 text-white relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <UtensilsCrossed className="w-10 h-10 text-red-400" />
              <span className="text-2xl font-bold font-['Space_Grotesk']">Trattoria Milano</span>
            </div>
            <p className="text-red-200 mb-6 max-w-sm">Authentic Italian cuisine in the heart of Melbourne. Traditional recipes, quality ingredients, warm hospitality.</p>
            <div className="space-y-3">
              <a href="mailto:bookings@trattoriamilano.com.au" className="flex items-center gap-3 text-red-200 hover:text-white transition-colors"><Mail className="w-5 h-5 text-red-400" />bookings@trattoriamilano.com.au</a>
              <div className="flex items-center gap-3 text-red-200"><MapPin className="w-5 h-5 text-red-400" />456 Lygon Street, Carlton</div>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="text-red-200 hover:text-white transition-colors">Menu</a></li>
              <li><a href="#pricing" className="text-red-200 hover:text-white transition-colors">QR Menu</a></li>
              <li><a href="#contact" className="text-red-200 hover:text-white transition-colors">Bookings</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-red-800 flex items-center justify-center hover:bg-red-700 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-red-800 flex items-center justify-center hover:bg-red-700 transition-colors"><Facebook className="w-5 h-5" /></a>
            </div>
          </div>
        </div>
        <div className="py-6 border-t border-red-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-red-300 text-sm">© {currentYear} Trattoria Milano. All rights reserved.</p>
          <p className="text-red-300 text-sm">Demo by <a href="mailto:hello@crateweb.com.au" className="underline">CrateWeb</a></p>
        </div>
      </div>
      <button onClick={scrollToTop} className="fixed bottom-8 right-8 w-12 h-12 bg-red-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-red-700 transition-colors duration-300 z-50"><ArrowUp className="w-5 h-5" /></button>
    </footer>
  )
}

export default Footer