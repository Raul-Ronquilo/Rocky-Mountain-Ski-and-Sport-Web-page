import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ContactFormEnhanced from "@/components/ContactFormEnhanced";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Storefront background image with dark overlay */}
      <div 
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage: 'url(https://static.where-e.com/United_States/Rocky-Mountain-Ski-Sport_3ec2d5ac80dd0b02832341505d562e43.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      />
      {/* Dark overlay for better text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/40"></div>
      
      {/* Subtle snowflake animation background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="snowflakes">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="snowflake" style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`
            }}>❄</div>
          ))}
        </div>
      </div>
      
      <div className="relative z-10">
        <Navbar />
        
        <div className="container mx-auto px-4 py-16">
          {/* Enhanced Header */}
          <div className="text-center mb-12 md:mb-16 animate-fade-in px-2">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-white via-ice-blue to-white bg-clip-text text-transparent">
              Get in Touch
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed px-4">
              Have questions about our rentals? We're here to help!
            </p>
          </div>

          {/* Two Column Grid - Equal Width */}
          <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
            {/* Visit Our Shop Card */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-[0_6px_20px_rgba(0,0,0,0.1)] border border-ice-blue/10 hover:shadow-[0_8px_30px_rgba(0,0,0,0.15)] transition-all duration-300 hover:-translate-y-1">
              <h2 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-gray-900 flex items-center gap-3">
                <div className="bg-gradient-to-br from-ice-blue to-navy p-2 rounded-lg">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                Visit Our Shop
              </h2>
              
              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4 group">
                  <div className="bg-gradient-to-br from-ice-blue/20 to-ice-blue/10 p-3 rounded-lg group-hover:scale-110 transition-transform">
                    <MapPin className="w-7 h-7 text-ice-blue" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1 text-gray-900">Location</h3>
                    <p className="text-gray-600">
                      1383 N Academy Blvd<br />
                      Colorado Springs, CO 80909
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="bg-gradient-to-br from-ice-blue/20 to-ice-blue/10 p-3 rounded-lg group-hover:scale-110 transition-transform">
                    <Phone className="w-7 h-7 text-ice-blue" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1 text-gray-900">Phone</h3>
                    <a href="tel:7193578820" className="text-gray-600 hover:text-ice-blue transition-colors">(719) 357-8820</a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="bg-gradient-to-br from-ice-blue/20 to-ice-blue/10 p-3 rounded-lg group-hover:scale-110 transition-transform">
                    <Mail className="w-7 h-7 text-ice-blue" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1 text-gray-900">Email</h3>
                    <a href="mailto:info@rockymountainskisport.com" className="text-gray-600 hover:text-ice-blue transition-colors">info@rockymountainskisport.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="bg-gradient-to-br from-ice-blue/20 to-ice-blue/10 p-3 rounded-lg group-hover:scale-110 transition-transform">
                    <Clock className="w-7 h-7 text-ice-blue" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1 text-gray-900">Hours</h3>
                    <div className="text-gray-600 text-sm space-y-1">
                      <p>Sunday: 10 AM – 7 PM</p>
                      <p>Monday – Saturday: 10 AM – 8 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Google Map Embed */}
              <div className="mt-8 rounded-xl overflow-hidden shadow-md border border-gray-200">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3105.1234567890123!2d-104.8014!3d38.8339!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87134f8c8c8c8c8c%3A0x1234567890abcdef!2s1383%20N%20Academy%20Blvd%2C%20Colorado%20Springs%2C%20CO%2080909!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full rounded-xl"
                  title="ROCKY MOUNTAIN SKI+ SPORT Location"
                ></iframe>
              </div>
            </div>

            {/* Send Us a Message Card */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-[0_6px_20px_rgba(0,0,0,0.1)] border border-ice-blue/10 hover:shadow-[0_8px_30px_rgba(0,0,0,0.15)] transition-all duration-300 hover:-translate-y-1">
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900">Send Us a Message</h2>
              <ContactFormEnhanced />
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
}
