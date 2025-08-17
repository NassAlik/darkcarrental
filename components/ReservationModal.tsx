'use client';

import React, { useState, useTransition } from 'react';
import { X, Calendar, MapPin, User, Mail, Phone, MessageSquare, Car, Loader2 } from 'lucide-react';
import { submitReservation, type ReservationData } from '@/actions/reservation';
import { PICKUP_LOCATIONS, type ReservationCar } from '@/types/car';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  car: ReservationCar;
}

const PICKUP_LOCATIONS_LOCAL = PICKUP_LOCATIONS;

export default function ReservationModal({ isOpen, onClose, car }: ReservationModalProps) {
  const [isPending, startTransition] = useTransition();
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
    returnLocation: '',
    returnDate: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.pickupLocation) {
      setSubmitStatus({
        type: 'error',
        message: 'Veuillez sélectionner un lieu de prise en charge',
      });
      return;
    }

    const reservationData: ReservationData = {
      ...formData,
      pickupLocation: formData.pickupLocation as typeof PICKUP_LOCATIONS[number],
      carName: car.name,
      carPrice: `${car.price.amount} ${car.price.currency} / ${car.price.period}`, // Convert number to string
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
        // Reset form after success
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
    
    // Clear status when user starts typing
    if (submitStatus.type) {
      setSubmitStatus({ type: null, message: '' });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      
      {/* Modal */}
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="relative bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-gray-900 border-b border-gray-800 px-6 py-4 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white">Réserver cette voiture</h2>
              <p className="text-gray-400 text-sm mt-1">
                {car.name} - {car.price.amount} {car.price.currency} / {car.price.period}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors p-2"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Status Messages */}
            {submitStatus.type && (
              <div className={`p-4 rounded-lg border ${
                submitStatus.type === 'success' 
                  ? 'bg-green-900/50 border-green-700 text-green-300' 
                  : 'bg-red-900/50 border-red-700 text-red-300'
              }`}>
                {submitStatus.message}
              </div>
            )}

            {/* Personal Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <User className="w-5 h-5 text-blue-400" />
                Informations personnelles
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Votre nom complet"
                    required
                  />
                  {submitStatus.fieldErrors?.fullName && (
                    <p className="text-red-400 text-sm mt-1">{submitStatus.fieldErrors.fullName[0]}</p>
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
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="+212 6XX XX XX XX"
                    required
                  />
                  {submitStatus.fieldErrors?.phone && (
                    <p className="text-red-400 text-sm mt-1">{submitStatus.fieldErrors.phone[0]}</p>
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
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="votre.email@exemple.com"
                  required
                />
                {submitStatus.fieldErrors?.email && (
                  <p className="text-red-400 text-sm mt-1">{submitStatus.fieldErrors.email[0]}</p>
                )}
              </div>
            </div>

            {/* Pickup Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-400" />
                Prise en charge
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Lieu de prise en charge *
                  </label>
                  <select
                    name="pickupLocation"
                    value={formData.pickupLocation}
                    onChange={handleChange}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Sélectionner un aéroport</option>
                    {PICKUP_LOCATIONS.map((location) => (
                      <option key={location} value={location}>
                        {location}
                      </option>
                    ))}
                  </select>
                  {submitStatus.fieldErrors?.pickupLocation && (
                    <p className="text-red-400 text-sm mt-1">{submitStatus.fieldErrors.pickupLocation[0]}</p>
                  )}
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
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                  {submitStatus.fieldErrors?.pickupDate && (
                    <p className="text-red-400 text-sm mt-1">{submitStatus.fieldErrors.pickupDate[0]}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Return Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-400" />
                Retour
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Lieu de retour *
                  </label>
                  <input
                    type="text"
                    name="returnLocation"
                    value={formData.returnLocation}
                    onChange={handleChange}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Adresse de retour"
                    required
                  />
                  {submitStatus.fieldErrors?.returnLocation && (
                    <p className="text-red-400 text-sm mt-1">{submitStatus.fieldErrors.returnLocation[0]}</p>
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
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                  {submitStatus.fieldErrors?.returnDate && (
                    <p className="text-red-400 text-sm mt-1">{submitStatus.fieldErrors.returnDate[0]}</p>
                  )}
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
                rows={4}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                placeholder="Avez-vous des demandes particulières ou des questions ?"
              />
            </div>

            {/* Submit Button */}
            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
                disabled={isPending}
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={isPending}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-600/50 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center gap-2"
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <Car className="w-5 h-5" />
                    Envoyer la demande
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}