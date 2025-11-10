import Link from 'next/link';
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-slate-900 to-slate-800 text-gray-300">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4 group">
              <div className="group-hover:scale-105 transition-transform">
                <img 
                  src="https://dhgf5mcbrms62.cloudfront.net/118913541/header-sVxYY6/Jkw4Xjw-200x200.png" 
                  alt="ROCKY MOUNTAIN SKI+ SPORT Logo" 
                  className="w-10 h-10 object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-white leading-tight">ROCKY MOUNTAIN</span>
                <span className="text-sm text-gray-400 leading-tight">SKI+ SPORT</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Colorado's trusted source for premium ski and snowboard rentals since 2010.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-ice-blue transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-ice-blue transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="/" className="text-gray-400 hover:text-ice-blue transition-colors text-sm">Home</Link></li>
              <li><Link href="/rentals" className="text-gray-400 hover:text-ice-blue transition-colors text-sm">Rentals</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-ice-blue transition-colors text-sm">Services</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-ice-blue transition-colors text-sm">Contact</Link></li>
              <li><Link href="/dashboard" className="text-gray-400 hover:text-ice-blue transition-colors text-sm">My Account</Link></li>
            </ul>
          </div>

          {/* Equipment */}
          <div>
            <h3 className="font-semibold text-white mb-4">Equipment</h3>
            <ul className="space-y-3">
              <li><span className="text-gray-400 text-sm">Snowboards</span></li>
              <li><span className="text-gray-400 text-sm">Skis</span></li>
              <li><span className="text-gray-400 text-sm">Boots & Bindings</span></li>
              <li><span className="text-gray-400 text-sm">Safety Gear</span></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-white mb-4">Visit Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 text-ice-blue mt-0.5 flex-shrink-0" />
                <span className="text-gray-400">1383 N Academy Blvd<br />Colorado Springs, CO 80909</span>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 text-ice-blue flex-shrink-0" />
                <a href="tel:7193578820" className="text-gray-400 hover:text-ice-blue transition-colors">(719) 357-8820</a>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4 text-ice-blue flex-shrink-0" />
                <a href="mailto:info@rockymountainskisport.com" className="text-gray-400 hover:text-ice-blue transition-colors">info@rockymountainskisport.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-700">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            © {currentYear} ROCKY MOUNTAIN SKI+ SPORT. All rights reserved.
          </div>
          
          <div className="flex gap-6 text-sm">
            <Link href="#" className="text-gray-400 hover:text-ice-blue transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-gray-400 hover:text-ice-blue transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}