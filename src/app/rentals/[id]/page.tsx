import { createClient } from "../../../../supabase/server";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { notFound } from "next/navigation";
import BookingForm from "@/components/booking-form";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function RentalDetailPage({ params }: { params: { id: string } }) {
  const supabase = await createClient();
  
  const { data: equipment, error } = await supabase
    .from('equipment')
    .select('*')
    .eq('id', params.id)
    .single();

  if (error || !equipment) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 via-gray-50 to-gray-100">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <Link href="/rentals">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Rentals
          </Button>
        </Link>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Equipment Details */}
          <div>
            <div className="bg-gradient-to-br from-gray-200/90 to-ice-blue/10 rounded-xl overflow-hidden shadow-lg mb-6 border border-ice-blue/10">
              <div className="aspect-[4/3] bg-gray-100">
                <img 
                  src={equipment.image_url || ''} 
                  alt={equipment.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-gray-200/90 to-ice-blue/10 rounded-xl p-8 shadow-lg border border-ice-blue/10">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-4xl font-bold mb-2">{equipment.name}</h1>
                  <div className="flex gap-2 mb-4">
                    <Badge className="bg-navy">{equipment.type}</Badge>
                    <Badge variant="outline" className="border-ice-blue text-ice-blue">{equipment.size}</Badge>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-bold text-navy">${equipment.price_per_day}</div>
                  <div className="text-gray-500">per day</div>
                </div>
              </div>
              
              {equipment.description && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-2">Description</h3>
                  <p className="text-gray-600 leading-relaxed">{equipment.description}</p>
                </div>
              )}

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4">What's Included</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-ice-blue rounded-full"></div>
                    Professional equipment inspection
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-ice-blue rounded-full"></div>
                    Basic maintenance included
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-ice-blue rounded-full"></div>
                    Flexible rental periods
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-ice-blue rounded-full"></div>
                    Expert fitting assistance
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div>
            <div className="bg-gradient-to-br from-snow-white to-ice-blue/5 rounded-xl p-8 shadow-lg sticky top-24 border border-ice-blue/10">
              <h2 className="text-2xl font-bold mb-6">Book This Equipment</h2>
              <BookingForm equipment={equipment} />
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
