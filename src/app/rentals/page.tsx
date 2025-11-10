import { createClient } from "../../../supabase/server";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default async function RentalsPage() {
  const supabase = await createClient();
  
  const { data: equipment, error } = await supabase
    .from('equipment')
    .select('*')
    .eq('available', true)
    .order('created_at', { ascending: false });

  const snowboards = equipment?.filter(item => item.type === 'snowboard') || [];
  const skis = equipment?.filter(item => item.type === 'ski') || [];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">Our Equipment</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Browse our selection of premium snowboards and skis. All equipment is professionally maintained and ready for the mountain.
          </p>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-12">
            <TabsTrigger value="all">All Equipment</TabsTrigger>
            <TabsTrigger value="snowboards">Snowboards</TabsTrigger>
            <TabsTrigger value="skis">Skis</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {equipment?.map((item) => (
                <EquipmentCard key={item.id} item={item} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="snowboards">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {snowboards.map((item) => (
                <EquipmentCard key={item.id} item={item} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="skis">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {skis.map((item) => (
                <EquipmentCard key={item.id} item={item} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {(!equipment || equipment.length === 0) && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No equipment available at the moment.</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}

function EquipmentCard({ item }: { item: any }) {
  return (
    <Link href={`/rentals/${item.id}`} className="group">
      <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
        <div className="aspect-[4/3] overflow-hidden bg-gray-100 relative">
          <img 
            src={item.image_url || ''} 
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <Badge className="absolute top-4 right-4 bg-blue-600 text-white">
            {item.type}
          </Badge>
        </div>
        <div className="p-6">
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-xl font-bold group-hover:text-blue-600 transition-colors">{item.name}</h3>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600">${item.price_per_day}</div>
              <div className="text-sm text-gray-500">per day</div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-gray-600 mb-3">
            <Badge variant="outline">{item.size}</Badge>
          </div>
          {item.description && (
            <p className="text-gray-600 text-sm line-clamp-2">{item.description}</p>
          )}
        </div>
      </div>
    </Link>
  );
}
