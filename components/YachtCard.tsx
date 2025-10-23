import Image from 'next/image';
import Link from 'next/link';

interface YachtCardProps {
  yacht: {
    id: string;
    name: string;
    model: string;
    length_m: number;
    cabins: number;
    capacity: number;
    price_per_week: number;
    image: string;
  };
}

export default function YachtCard({ yacht }: YachtCardProps) {
  return (
    <Link href={`/yachts/${yacht.id}`} className="group">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
        <div className="relative h-64 overflow-hidden">
          <Image
            src={yacht.image}
            alt={yacht.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-4 right-4 bg-luxury-gold text-white px-3 py-1 rounded-full text-sm font-semibold">
            {yacht.length_m}m
          </div>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-serif font-bold text-luxury-navy-dark mb-2">
            {yacht.name}
          </h3>
          <p className="text-gray-600 mb-4 text-sm">{yacht.model}</p>
          
          <div className="flex justify-between items-center text-sm text-gray-600 mb-4">
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {yacht.capacity} pers.
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              {yacht.cabins} cabines
            </div>
          </div>
          
          <div className="border-t pt-4 flex justify-between items-center">
            <div>
              <span className="text-2xl font-bold text-luxury-navy-dark">
                {yacht.price_per_week.toLocaleString('fr-FR')}€
              </span>
              <span className="text-sm text-gray-500 ml-1">/semaine</span>
            </div>
            <button className="bg-luxury-navy text-white px-4 py-2 rounded-md hover:bg-luxury-navy-dark transition-colors font-medium">
              Voir détails
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
