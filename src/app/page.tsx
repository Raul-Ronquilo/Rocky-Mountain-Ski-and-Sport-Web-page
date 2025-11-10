import Footer from "@/components/footer";
import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import { Mountain, Shield, Clock, Award } from 'lucide-react';
import { createClient } from "../../supabase/server";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function Home() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  const { data: featuredEquipment } = await supabase
    .from('equipment')
    .select('*')
    .eq('available', true)
    .limit(3);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 via-gray-50 to-gray-100">
      <Navbar />
      <Hero />
      
      {/* About Section */}
      <section className="py-24 bg-gradient-to-b from-gray-100 to-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-20 animate-fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-900">Your Mountain Adventure Starts Here</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              ROCKY MOUNTAIN SKI+ SPORT provides premium snowboard and ski equipment for riders of all levels. 
              Whether you're hitting the park or exploring backcountry, we've got you covered with 
              top-quality gear at affordable prices.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Mountain className="w-8 h-8" />, title: "Premium Equipment", description: "Top brands like Burton, K2, and Rossignol" },
              { icon: <Shield className="w-8 h-8" />, title: "Safety First", description: "All gear professionally maintained and inspected" },
              { icon: <Clock className="w-8 h-8" />, title: "Flexible Rentals", description: "Daily, weekly, or seasonal rental options" },
              { icon: <Award className="w-8 h-8" />, title: "Expert Service", description: "Knowledgeable staff to help you choose" }
            ].map((feature, index) => (
              <div key={index} className="group text-center p-8 rounded-2xl bg-gradient-to-br from-gray-200/80 via-gray-100 to-ice-blue/10 border border-ice-blue/20 hover:border-ice-blue hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="text-ice-blue mb-4 flex justify-center group-hover:scale-110 transition-transform">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Equipment */}
      {featuredEquipment && featuredEquipment.length > 0 && (
        <section className="py-24 bg-gradient-to-b from-gray-50 via-gray-100 to-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-gray-900">Featured Equipment</h2>
              <p className="text-gray-600 text-lg">Check out some of our most popular rentals</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {featuredEquipment.map((item) => (
                <Link key={item.id} href={`/rentals/${item.id}`} className="group">
                  <div className="bg-gradient-to-br from-gray-200/90 to-ice-blue/10 rounded-2xl overflow-hidden border border-ice-blue/20 hover:border-ice-blue shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                    <div className="aspect-[4/3] overflow-hidden bg-gray-100 relative">
                      <img 
                        src={item.image_url || ''} 
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-semibold text-gray-900 group-hover:text-ice-blue transition-colors">{item.name}</h3>
                        <div className="text-right">
                          <span className="text-2xl font-bold text-navy">${item.price_per_day}</span>
                          <span className="text-sm text-gray-500 block">per day</span>
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm mb-2">{item.size} • {item.type}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            
            <div className="text-center">
              <Link href="/rentals">
                <Button size="lg" className="bg-gradient-to-r from-ice-blue to-navy hover:from-ice-blue/90 hover:to-navy/90 text-white text-lg px-10 py-6 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                  View All Equipment
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-ice-blue via-navy to-ice-blue text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00ek0xMiAxNmMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHptMCAyNGMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">Ready to Hit the Slopes?</h2>
          <p className="text-xl mb-10 text-white/90 max-w-2xl mx-auto leading-relaxed">
            Book your equipment today and get ready for an unforgettable mountain experience.
          </p>
          <Link href="/rentals">
            <Button size="lg" className="text-lg px-10 py-7 bg-gradient-to-r from-warm-orange to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white border-none shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
              Book Now
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}