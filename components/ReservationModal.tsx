'use client';

import { useState } from 'react';

interface ReservationModalProps {
  yacht: {
    id: string;
    name: string;
    model: string;
    price_per_week: number;
  };
}

export default function ReservationModal({ yacht }: ReservationModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    startDate: '',
    endDate: '',
    guests: 1,
    payOption: 'full',
  });

  const calculateWeeks = () => {
    if (!formData.startDate || !formData.endDate) return 0;
    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.ceil(diffDays / 7);
  };

  const weeks = calculateWeeks();
  const totalPrice = yacht.price_per_week * weeks;
  const firstPayment = formData.payOption === '2-tranches' ? totalPrice * 0.5 : totalPrice;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    alert('Fonction de paiement PayPal à implémenter - Montant: ' + firstPayment.toLocaleString('fr-FR') + '€');
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="w-full bg-luxury-gold hover:bg-opacity-90 text-white px-6 py-3 rounded-md font-semibold transition-all shadow-md hover:shadow-lg"
      >
        Réserver maintenant
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-serif font-bold text-luxury-navy-dark">
                  Réserver {yacht.name}
                </h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6">
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                    placeholder="Votre nom complet"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                      placeholder="votre@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                      Téléphone *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                      placeholder="+33 X XX XX XX XX"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-1">
                      Date de début *
                    </label>
                    <input
                      type="date"
                      id="startDate"
                      required
                      value={formData.startDate}
                      onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-1">
                      Date de fin *
                    </label>
                    <input
                      type="date"
                      id="endDate"
                      required
                      value={formData.endDate}
                      onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="guests" className="block text-sm font-medium text-gray-700 mb-1">
                    Nombre de personnes *
                  </label>
                  <input
                    type="number"
                    id="guests"
                    required
                    min="1"
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Option de paiement *
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-start p-4 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50">
                      <input
                        type="radio"
                        name="payOption"
                        value="full"
                        checked={formData.payOption === 'full'}
                        onChange={(e) => setFormData({ ...formData, payOption: e.target.value })}
                        className="mt-1 mr-3"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">Payer en totalité</p>
                        <p className="text-sm text-gray-600">Payez le montant total maintenant</p>
                      </div>
                    </label>

                    <label className="flex items-start p-4 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50">
                      <input
                        type="radio"
                        name="payOption"
                        value="2-tranches"
                        checked={formData.payOption === '2-tranches'}
                        onChange={(e) => setFormData({ ...formData, payOption: e.target.value })}
                        className="mt-1 mr-3"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">Payer en 2 tranches</p>
                        <p className="text-sm text-gray-600">
                          Payez 50% maintenant et 50% plus tard
                        </p>
                      </div>
                    </label>
                  </div>
                </div>

                {weeks > 0 && (
                  <div className="bg-luxury-cream p-4 rounded-lg">
                    <h3 className="font-semibold mb-3">Récapitulatif</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Durée:</span>
                        <span className="font-medium">{weeks} semaine{weeks > 1 ? 's' : ''}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Prix par semaine:</span>
                        <span className="font-medium">{yacht.price_per_week.toLocaleString('fr-FR')}€</span>
                      </div>
                      <div className="flex justify-between font-bold text-base pt-2 border-t border-gray-300">
                        <span>Prix total:</span>
                        <span className="text-luxury-gold">{totalPrice.toLocaleString('fr-FR')}€</span>
                      </div>
                      {formData.payOption === '2-tranches' && (
                        <div className="flex justify-between text-luxury-navy pt-2">
                          <span>À payer maintenant (50%):</span>
                          <span className="font-semibold">{firstPayment.toLocaleString('fr-FR')}€</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 rounded-md font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={weeks === 0}
                  className="flex-1 bg-luxury-gold hover:bg-opacity-90 text-white px-6 py-3 rounded-md font-semibold transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Procéder au paiement
                </button>
              </div>

              <p className="text-xs text-gray-500 text-center mt-4">
                Paiement sécurisé via PayPal. Vos données sont protégées.
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
