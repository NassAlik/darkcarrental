'use client';

import React, { useState } from 'react';
import { Calendar } from 'lucide-react';
import ReservationModal from './ReservationModal';
import { type ReservationCar } from '@/types/car';

interface ReservationButtonProps {
  car: ReservationCar;
}

export default function ReservationButton({ car }: ReservationButtonProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className="flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold transition-colors duration-200"
      >
        <Calendar className="w-5 h-5 mr-2" />
        Réserver maintenant
      </button>

      <ReservationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        car={car}
      />
    </>
  );
}