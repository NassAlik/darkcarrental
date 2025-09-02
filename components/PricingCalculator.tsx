'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Car, Calendar, TrendingDown, Clock } from 'lucide-react';
import Link from 'next/link';

interface PricingCalculatorProps {
  className?: string;
}

const PricingCalculator = ({ className = "" }: PricingCalculatorProps) => {
  const [dailyRate, setDailyRate] = useState<number>(200);
  const [days, setDays] = useState<number>(1);
  const [totalPrice, setTotalPrice] = useState<number>(0);
  const [discount, setDiscount] = useState<number>(0);
  const [originalPrice, setOriginalPrice] = useState<number>(0);

  // Calculate pricing with discounts
  useEffect(() => {
    const basePrice = dailyRate * days;
    let discountPercentage = 0;

    // Apply discount tiers
    if (days >= 10) {
      discountPercentage = 20; // 20% discount for 10+ days
    } else if (days >= 5) {
      discountPercentage = 10; // 10% discount for 5-9 days
    }

    const discountAmount = (basePrice * discountPercentage) / 100;
    const finalPrice = basePrice - discountAmount;

    setOriginalPrice(basePrice);
    setDiscount(discountPercentage);
    setTotalPrice(finalPrice);
  }, [dailyRate, days]);

  return (
    <div className={`w-4/5 max-w-none mx-auto bg-gray-900/60 backdrop-blur-sm rounded-3xl border border-gray-800/50 shadow-2xl ${className}`}>
      {/* Header */}
      <div className="flex items-center gap-3 p-8 border-b border-gray-800/50">
        <div className="w-12 h-12 bg-blue-600/20 rounded-full flex items-center justify-center">
          <Car className="w-6 h-6 text-blue-400" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-white">Calculateur de Location</h3>
          <p className="text-gray-400 text-sm">Calculez le coût de votre location de voiture</p>
        </div>
      </div>

      <div className="p-8 space-y-8">
        {/* First Row - Daily Rate and Days Only */}
        <div className="flex gap-8 items-end">
          {/* Daily Rate Input */}
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-300 mb-3">
              Tarif par jour (DH)
            </label>
            <div className="relative">
              <input
                type="number"
                min="50"
                max="2000"
                value={dailyRate}
                onChange={(e) => setDailyRate(Number(e.target.value))}
                className="w-full bg-gray-800/50 border border-gray-700 rounded-xl px-4 py-3 text-white text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <span className="text-gray-400 text-sm">DH/jour</span>
              </div>
            </div>
          </div>

          {/* Days Selector */}
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-300 mb-3">
              Nombre de jours
            </label>
            
            {/* Quick Selection Buttons */}
            <div className="flex gap-2 mb-2">
              {[1, 3, 7, 14].map((dayOption) => (
                <motion.button
                  key={dayOption}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setDays(dayOption)}
                  className={`py-2 px-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                    days === dayOption
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50 hover:text-white'
                  }`}
                >
                  {dayOption}j
                </motion.button>
              ))}
            </div>

            {/* Custom Days Input */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Calendar className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="number"
                min="1"
                max="365"
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                placeholder="Jours personnalisés"
              />
            </div>
          </div>
        </div>

        {/* Second Row - Price Summary and Discounts */}
        <div className="flex flex-wrap gap-6 items-start">
          {/* Price Breakdown */}
          <div className="flex-1 min-w-96 space-y-3">
            <div className="flex justify-between items-center text-gray-300">
              <span>Tarif journalier:</span>
              <span>{dailyRate} DH</span>
            </div>
            
            <div className="flex justify-between items-center text-gray-300">
              <span>Nombre de jours:</span>
              <span>{days} jour{days > 1 ? 's' : ''}</span>
            </div>

            <div className="flex justify-between items-center text-gray-300">
              <span>Prix de base:</span>
              <span>{originalPrice.toLocaleString()} DH</span>
            </div>
            
            {discount > 0 && (
              <div className="flex justify-between items-center text-green-400">
                <span>Remise ({discount}%):</span>
                <span>-{(originalPrice - totalPrice).toLocaleString()} DH</span>
              </div>
            )}
            
            <div className="border-t border-gray-700 pt-3">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold text-white">Prix total:</span>
                <motion.span
                  key={totalPrice}
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  className="text-2xl font-bold text-blue-400"
                >
                  {totalPrice.toLocaleString()} DH
                </motion.span>
              </div>
              {days > 1 && (
                <p className="text-gray-400 text-sm mt-1">
                  Soit {Math.round(totalPrice / days).toLocaleString()} DH/jour
                </p>
              )}
            </div>
          </div>

          {/* Discount Tiers Info and Reserve Button */}
          <div className="flex-1 min-w-64 max-w-80 space-y-4">
            {/* Discount Tiers Info */}
            <div className="bg-gray-800/30 rounded-xl p-4">
              <h4 className="text-white font-semibold text-sm mb-3">Nos remises:</h4>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center text-gray-400">
                  <span>5-9 jours:</span>
                  <span className="text-yellow-400 font-medium">-10%</span>
                </div>
                <div className="flex justify-between items-center text-gray-400">
                  <span>10+ jours:</span>
                  <span className="text-green-400 font-medium">-20%</span>
                </div>
              </div>
            </div>

            {/* Reserve Button */}
            <Link href="/cars">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full max-w-64 mx-auto bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg"
              >
                <Calendar className="w-5 h-5" />
                <span>Réserver</span>
              </motion.button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingCalculator;