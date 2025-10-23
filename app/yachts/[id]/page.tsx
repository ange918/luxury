import Image from 'next/image';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ReservationModal from '@/components/ReservationModal';
import YACHTS from '@/data/yachts';

export async function generateStaticParams() {
  return YACHTS.map((yacht) => ({
    id: yacht.id,
  }));
}

export default async function YachtDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const yacht = YACHTS.find((y) => y.id === id);

  if (!yacht) {
    notFound();
  }

  const crew = [
    {
      name: 'Capitaine Marcel',
      role: 'Capitaine',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop'
    },
    {
      name: 'Sophie Laurent',
      role: 'Hôtesse',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop'
    },
    {
      name: 'Pierre Dubois',
      role: 'Matelot',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop'
    },
  ];

  return (
    <>
      <Header />
      
      <main className="bg-luxury-cream min-h-screen">
        <section className="relative h-[60vh]">
          <Image
            src={yacht.image}
            alt={yacht.name}
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">{yacht.name}</h1>
              <p className="text-2xl font-light">{yacht.model}</p>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
                <h2 className="text-3xl font-serif font-bold mb-6">Caractéristiques</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="text-center p-4 bg-luxury-cream rounded-lg">
                    <svg className="w-8 h-8 mx-auto mb-2 text-luxury-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    <p className="text-2xl font-bold text-luxury-navy-dark">{yacht.length_m}m</p>
                    <p className="text-sm text-gray-600">Longueur</p>
                  </div>
                  <div className="text-center p-4 bg-luxury-cream rounded-lg">
                    <svg className="w-8 h-8 mx-auto mb-2 text-luxury-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    <p className="text-2xl font-bold text-luxury-navy-dark">{yacht.cabins}</p>
                    <p className="text-sm text-gray-600">Cabines</p>
                  </div>
                  <div className="text-center p-4 bg-luxury-cream rounded-lg">
                    <svg className="w-8 h-8 mx-auto mb-2 text-luxury-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <p className="text-2xl font-bold text-luxury-navy-dark">{yacht.capacity}</p>
                    <p className="text-sm text-gray-600">Personnes</p>
                  </div>
                  <div className="text-center p-4 bg-luxury-cream rounded-lg">
                    <svg className="w-8 h-8 mx-auto mb-2 text-luxury-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-2xl font-bold text-luxury-navy-dark">{yacht.price_per_week.toLocaleString('fr-FR')}€</p>
                    <p className="text-sm text-gray-600">Par semaine</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
                <h2 className="text-3xl font-serif font-bold mb-6">Description</h2>
                <div className="prose max-w-none text-gray-700">
                  <p className="mb-4">
                    Le {yacht.name} est un yacht d'exception alliant luxe, confort et performance. 
                    Avec ses {yacht.length_m} mètres de longueur, ce magnifique {yacht.model} peut 
                    accueillir jusqu'à {yacht.capacity} personnes dans {yacht.cabins} cabines élégamment aménagées.
                  </p>
                  <p className="mb-4">
                    Équipé des dernières technologies de navigation et offrant un confort optimal, 
                    ce yacht est parfait pour des vacances inoubliables en mer. Profitez de ses espaces 
                    de vie spacieux, de son équipement haut de gamme et de son équipage professionnel.
                  </p>
                  <h3 className="text-xl font-semibold mt-6 mb-3">Équipements</h3>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Climatisation complète</li>
                    <li>Wifi haut débit</li>
                    <li>Équipement de plongée</li>
                    <li>Jet-ski et jouets nautiques</li>
                    <li>Système audio premium</li>
                    <li>Plateforme de bain</li>
                  </ul>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-8">
                <h2 className="text-3xl font-serif font-bold mb-6">Notre Équipage</h2>
                <p className="text-gray-600 mb-6">
                  Une équipe professionnelle et expérimentée à votre service pour garantir une expérience parfaite
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {crew.map((member, index) => (
                    <div key={index} className="text-center">
                      <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                        <Image
                          src={member.image}
                          alt={member.name}
                          fill
                          sizes="128px"
                          className="object-cover"
                        />
                      </div>
                      <h3 className="font-semibold text-lg text-luxury-navy-dark">{member.name}</h3>
                      <p className="text-luxury-gold font-medium">{member.role}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-lg p-6 sticky top-24">
                <div className="text-center mb-6">
                  <p className="text-gray-600 mb-2">À partir de</p>
                  <p className="text-4xl font-bold text-luxury-navy-dark mb-1">
                    {yacht.price_per_week.toLocaleString('fr-FR')}€
                  </p>
                  <p className="text-gray-500">par semaine</p>
                </div>
                
                <ReservationModal yacht={yacht} />

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h3 className="font-semibold mb-4">Informations</h3>
                  <ul className="space-y-3 text-sm text-gray-600">
                    <li className="flex items-center">
                      <svg className="w-5 h-5 mr-2 text-luxury-gold" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Équipage professionnel inclus
                    </li>
                    <li className="flex items-center">
                      <svg className="w-5 h-5 mr-2 text-luxury-gold" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Carburant et taxes inclus
                    </li>
                    <li className="flex items-center">
                      <svg className="w-5 h-5 mr-2 text-luxury-gold" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Annulation flexible
                    </li>
                    <li className="flex items-center">
                      <svg className="w-5 h-5 mr-2 text-luxury-gold" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Paiement sécurisé
                    </li>
                  </ul>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <p className="text-sm text-gray-600 text-center">
                    Une question ? Contactez-nous au<br />
                    <a href="tel:+33400000000" className="text-luxury-gold font-semibold">+33 4 XX XX XX XX</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
