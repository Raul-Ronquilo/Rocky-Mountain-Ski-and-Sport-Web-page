import { createClient } from "../../../supabase/server";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import RentalCard from "@/components/RentalCard";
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
    <div className="min-h-screen bg-gradient-to-b from-gray-100 via-gray-50 to-gray-100">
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
                <RentalCard key={item.id} item={item} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="snowboards">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {snowboards.map((item) => (
                <RentalCard key={item.id} item={item} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="skis">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {skis.map((item) => (
                <RentalCard key={item.id} item={item} />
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
