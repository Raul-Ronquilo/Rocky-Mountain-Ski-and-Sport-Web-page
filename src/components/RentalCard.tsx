import Link from "next/link";
import { Badge } from "./ui/badge";

interface RentalCardProps {
  item: {
    id: string;
    name: string;
    size: string;
    price_per_day: number;
    image_url: string | null;
    type: string;
    description?: string;
  };
}

export default function RentalCard({ item }: RentalCardProps) {
  return (
    <Link href={`/rentals/${item.id}`} className="group">
      <div className="bg-gradient-to-br from-gray-200/90 to-ice-blue/10 rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-ice-blue/20">
        <div className="aspect-[4/3] overflow-hidden bg-gray-100 relative">
          <img 
            src={item.image_url || '/placeholder-equipment.jpg'} 
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <Badge className="absolute top-4 right-4 bg-navy text-white">
            {item.type}
          </Badge>
        </div>
        <div className="p-6">
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-xl font-bold group-hover:text-ice-blue transition-colors text-gray-900">
              {item.name}
            </h3>
            <div className="text-right">
              <div className="text-2xl font-bold text-navy">${item.price_per_day}</div>
              <div className="text-sm text-gray-500">per day</div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-gray-600 mb-3">
            <Badge variant="outline" className="border-ice-blue text-ice-blue">
              {item.size}
            </Badge>
          </div>
          {item.description && (
            <p className="text-gray-600 text-sm line-clamp-2">{item.description}</p>
          )}
        </div>
      </div>
    </Link>
  );
}

