import { Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-stone-50 py-20 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8">
          
          <div className="md:col-span-1">
            <h4 className="font-serif text-2xl tracking-widest uppercase text-stone-900 mb-6">
              Lebo's
            </h4>
            <p className="text-stone-500 font-light leading-relaxed mb-6">
              The epitome of luxury hair care. Where artistry meets elegance.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-stone-400 hover:text-stone-900 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-stone-400 hover:text-stone-900 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-stone-400 hover:text-stone-900 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h5 className="text-sm tracking-[0.2em] uppercase text-stone-900 mb-6">Visit Us</h5>
            <p className="text-stone-600 font-light mb-2">ext19, 60 Harper St</p>
            <p className="text-stone-600 font-light mb-2">Naturena</p>
            <p className="text-stone-600 font-light mb-6">Johannesburg South, 2095</p>
            <a href="https://maps.google.com/?q=60+Harper+St,+Naturena,+Johannesburg+South,+2095" target="_blank" rel="noreferrer" className="text-sm font-medium uppercase tracking-widest text-stone-900 border-b border-stone-900 pb-1">
              Get Directions
            </a>
          </div>

          <div>
            <h5 className="text-sm tracking-[0.2em] uppercase text-stone-900 mb-6">Contact</h5>
            <p className="text-stone-600 font-light mb-2">bookings@lebohairsalon.co.za</p>
            <p className="text-stone-600 font-light mb-6">078 033 4480</p>
            <a href="tel:0780334480" className="text-sm font-medium uppercase tracking-widest text-stone-900 border-b border-stone-900 pb-1">
              Book Appointment
            </a>
          </div>

          <div>
            <h5 className="text-sm tracking-[0.2em] uppercase text-stone-900 mb-6">Hours</h5>
            <ul className="text-stone-600 font-light space-y-2">
              <li className="flex justify-between"><span>Mon - Wed</span> <span>9am - 7pm</span></li>
              <li className="flex justify-between"><span>Thu - Fri</span> <span>9am - 8pm</span></li>
              <li className="flex justify-between"><span>Saturday</span> <span>9am - 6pm</span></li>
              <li className="flex justify-between"><span>Sunday</span> <span>Closed</span></li>
            </ul>
          </div>

        </div>

        <div className="mt-20 pt-8 border-t border-stone-200 text-center flex flex-col md:flex-row justify-between items-center text-sm text-stone-400 font-light">
          <p>&copy; {new Date().getFullYear()} Lebo's Salon. All rights reserved.</p>
          <div className="space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-stone-900 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-stone-900 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
