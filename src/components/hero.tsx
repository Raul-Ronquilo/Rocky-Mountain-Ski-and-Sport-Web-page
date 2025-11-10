import Link from "next/link";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-cyan-900 to-slate-900 text-white">
      {/* Background image with overlay - Snow-covered mountain range */}
      <div 
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: 'url(https://www.cpr.org/cdn-cgi/image/width=1440,quality=75,format=auto/https://wp-cpr.s3.amazonaws.com/uploads/2024/11/241111-pikes-peak-winter-snow-hv.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00ek0xMiAxNmMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHptMCAyNGMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
      
      <div className="relative pt-24 pb-32 sm:pt-32 sm:pb-40 lg:pt-40 lg:pb-48">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-5xl mx-auto animate-fade-in">
            <div className="inline-block mb-6 px-4 py-2 bg-ice-blue/20 backdrop-blur-sm border border-ice-blue/30 rounded-full">
              <span className="text-ice-blue text-sm font-medium">Colorado's Premier Rental Shop</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 tracking-tight leading-tight">
              Your Ride. Your Adventure.
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-ice-blue to-navy mt-2">
                Made Easy.
              </span>
            </h1>
            
            <p className="text-xl sm:text-2xl mb-10 text-gray-200 leading-relaxed max-w-3xl mx-auto">
              Experience the mountains with premium snowboards and skis from Burton, K2, and Rossignol. 
              Expert fitting, unbeatable prices, local service.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/rentals">
                <Button size="lg" className="text-lg px-10 py-7 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 hover:from-gray-300 hover:via-ice-blue/30 hover:to-gray-300 text-navy border border-ice-blue/30 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 group">
                  Book Your Gear
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              
              <Link href="/contact">
                <Button size="lg" className="text-lg px-10 py-7 bg-gradient-to-r from-ice-blue to-navy hover:from-ice-blue/90 hover:to-navy/90 text-white border-none shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
                  Visit Our Shop
                </Button>
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-ice-blue rounded-full"></div>
                <span>Premium Equipment</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-ice-blue rounded-full"></div>
                <span>Expert Fitting</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-ice-blue rounded-full"></div>
                <span>Local Service</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative wave with mountain ridges effect */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#E5E7EB"/>
        </svg>
      </div>
    </div>
  );
}