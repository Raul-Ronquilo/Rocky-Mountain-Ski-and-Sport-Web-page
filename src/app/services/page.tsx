import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Wrench, Shield, Clock, Award, Package, Users } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      icon: <Package className="w-8 h-8" />,
      title: "Equipment Rental",
      description: "Premium snowboards, skis, boots, and bindings from top brands like Burton, K2, and Rossignol.",
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: "Equipment Tuning",
      description: "Professional waxing, edge sharpening, and binding adjustments to keep your gear in perfect condition.",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Safety Inspections",
      description: "Comprehensive equipment checks to ensure everything is safe and ready for the mountain.",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Expert Fitting",
      description: "Personalized fitting service to match you with the perfect equipment for your skill level and style.",
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Flexible Rentals",
      description: "Daily, weekly, or seasonal rental options to fit your schedule and budget.",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Premium Brands",
      description: "Only the best equipment from trusted manufacturers with the latest technology and features.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 via-gray-50 to-gray-100">
      <Navbar />
      
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 text-navy">Our Services</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need for an unforgettable mountain adventure
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-xl transition-all duration-300 border border-ice-blue/20 hover:border-ice-blue bg-gradient-to-br from-gray-200/90 to-ice-blue/10">
              <CardHeader>
                <div className="text-ice-blue mb-4">{service.icon}</div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-gray-600">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-ice-blue to-navy rounded-2xl p-12 text-center text-white shadow-xl">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-white/90">
            Browse our equipment and book your rental today
          </p>
          <a
            href="/rentals"
            className="inline-block bg-warm-orange hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            View Equipment
          </a>
        </div>
      </div>

      <Footer />
    </div>
  );
}

