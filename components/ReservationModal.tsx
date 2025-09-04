'use client';

import React, { useState, useTransition, useEffect } from 'react';
import ReactDOM from 'react-dom';
import { 
  X, Calendar, MapPin, User, MessageSquare, Car, Loader2 
} from 'lucide-react';
import { submitReservation, type ReservationData } from '@/actions/reservation';
import { PICKUP_LOCATIONS, type ReservationCar } from '@/types/car';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  car: ReservationCar;
}

export default function ReservationModal({ isOpen, onClose, car }: ReservationModalProps) {
  const [isPending, startTransition] = useTransition();
  const [mounted, setMounted] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
    fieldErrors?: Record<string, string[]>;
  }>({ type: null, message: '', fieldErrors: {} });

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    pickupLocation: '' as typeof PICKUP_LOCATIONS[number] | '',
    pickupDate: '',
    returnLocation: '' as typeof PICKUP_LOCATIONS[number] | '',
    returnDate: '',
    message: '',
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.pickupLocation) {
      setSubmitStatus({
        type: 'error',
        message: 'Veuillez sélectionner un lieu de prise en charge',
      });
      return;
    }

    if (!formData.returnLocation) {
      setSubmitStatus({
        type: 'error',
        message: 'Veuillez sélectionner un lieu de retour',
      });
      return;
    }

    const reservationData: ReservationData = {
      ...formData,
      pickupLocation: formData.pickupLocation as typeof PICKUP_LOCATIONS[number],
      returnLocation: formData.returnLocation as typeof PICKUP_LOCATIONS[number],
      carName: car.name,
      carPrice: `${car.price.amount} ${car.price.currency} / ${car.price.period}`,
      carCategory: car.category,
      carSlug: car.slug,
    };

    startTransition(async () => {
      const result = await submitReservation(reservationData);
      
      if (result.success) {
        setSubmitStatus({
          type: 'success',
          message: 'Votre demande de réservation a été envoyée avec succès! Nous vous contacterons bientôt.',
        });
        setTimeout(() => {
          setFormData({
            fullName: '',
            email: '',
            phone: '',
            pickupLocation: '',
            pickupDate: '',
            returnLocation: '',
            returnDate: '',
            message: '',
          });
          setSubmitStatus({ type: null, message: '' });
          onClose();
        }, 3000);
      } else {
        setSubmitStatus({
          type: 'error',
          message: result.error || 'Une erreur est survenue',
          fieldErrors: result.fieldErrors,
        });
      }
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (submitStatus.type) {
      setSubmitStatus({ type: null, message: '' });
    }
  };

  if (!isOpen || !mounted) return null;

  return ReactDOM.createPortal(
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      {/* Modal - Improved mobile responsiveness */}
      <div className="relative min-h-screen flex items-center justify-center p-2 sm:p-4">
        <div className="relative bg-gray-900 border border-gray-800 rounded-lg sm:rounded-2xl w-full max-w-2xl max-h-[95vh] sm:max-h-[90vh] overflow-y-auto">
          {/* Header - Better mobile spacing */}
          <div className="sticky top-0 bg-gray-900 border-b border-gray-800 px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg sm:text-2xl font-bold text-white">Réserver cette voiture</h2>
              <p className="text-gray-400 text-xs sm:text-sm mt-1">
                {car.name} - {car.price.amount} {car.price.currency} / {car.price.period}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors p-1 sm:p-2"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Form - Improved mobile spacing */}
          <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 sm:space-y-6">
            {submitStatus.type && (
              <div className={`p-3 sm:p-4 rounded-lg border text-sm ${
                submitStatus.type === 'success' 
                  ? 'bg-green-900/50 border-green-700 text-green-300' 
                  : 'bg-red-900/50 border-red-700 text-red-300'
              }`}>
                {submitStatus.message}
              </div>
            )}

            {/* Personal Information */}
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-base sm:text-lg font-semibold text-white flex items-center gap-2">
                <User className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
                Informations personnelles
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Votre nom complet"
                    required
                  />
                  {submitStatus.fieldErrors?.fullName && (
                    <p className="text-red-400 text-xs sm:text-sm mt-1">{submitStatus.fieldErrors.fullName[0]}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="+212 6XX XX XX XX"
                    required
                  />
                  {submitStatus.fieldErrors?.phone && (
                    <p className="text-red-400 text-xs sm:text-sm mt-1">{submitStatus.fieldErrors.phone[0]}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="votre.email@exemple.com"
                  required
                />
                {submitStatus.fieldErrors?.email && (
                  <p className="text-red-400 text-xs sm:text-sm mt-1">{submitStatus.fieldErrors.email[0]}</p>
                )}
              </div>
            </div>

            {/* Pickup Info */}
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-base sm:text-lg font-semibold text-white flex items-center gap-2">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
                Prise en charge
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Lieu de prise en charge *
                  </label>
                  <select
                    name="pickupLocation"
                    value={formData.pickupLocation}
                    onChange={handleChange}
                    className="w-full appearance-none bg-gray-800 border border-gray-700 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Sélectionner un aéroport</option>
                    {PICKUP_LOCATIONS.map((location) => (
                      <option key={location} value={location} className="text-sm sm:text-base">
                        {location}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Date de prise en charge *
                  </label>
                  <input
                    type="datetime-local"
                    name="pickupDate"
                    value={formData.pickupDate}
                    onChange={handleChange}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Return Info */}
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-base sm:text-lg font-semibold text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
                Retour
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Lieu de retour *
                  </label>
                  <select
                    name="returnLocation"
                    value={formData.returnLocation}
                    onChange={handleChange}
                    className="w-full appearance-none bg-gray-800 border border-gray-700 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Sélectionner un aéroport</option>
                    {PICKUP_LOCATIONS.map((location) => (
                      <option key={location} value={location} className="text-sm sm:text-base">
                        {location}
                      </option>
                    ))}
                  </select>
                  {submitStatus.fieldErrors?.returnLocation && (
                    <p className="text-red-400 text-xs sm:text-sm mt-1">{submitStatus.fieldErrors.returnLocation[0]}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Date de retour *
                  </label>
                  <input
                    type="datetime-local"
                    name="returnDate"
                    value={formData.returnDate}
                    onChange={handleChange}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Message (optionnel)
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={3}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                placeholder="Avez-vous des demandes particulières ou des questions ?"
              />
            </div>

            {/* Actions - Improved mobile buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4">
              <button
                type="button"
                onClick={onClose}
                className="order-2 sm:order-1 flex-1 bg-gray-700 hover:bg-gray-600 text-white px-4 sm:px-6 py-3 sm:py-3 rounded-lg font-semibold text-sm sm:text-base transition-colors duration-200"
                disabled={isPending}
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={isPending}
                className="order-1 sm:order-2 flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-600/50 text-white px-4 sm:px-6 py-3 sm:py-3 rounded-lg font-semibold text-sm sm:text-base transition-colors duration-200 flex items-center justify-center gap-2"
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
                    <span className="hidden xs:inline">Envoi en cours...</span>
                    <span className="xs:hidden">Envoi...</span>
                  </>
                ) : (
                  <>
                    <Car className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span className="hidden xs:inline">Envoyer la demande</span>
                    <span className="xs:hidden">Envoyer</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>,
    document.body
  );
}