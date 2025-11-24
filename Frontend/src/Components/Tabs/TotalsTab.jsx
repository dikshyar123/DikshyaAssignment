import React from "react";

export default function TotalsTab() {
  const services = [
    { id: 1, parts: 0, labor: 85 },
    { id: 2, parts: 45, labor: 35 },
    { id: 3, parts: 120, labor: 60 },
  ];

  const totalParts = services.reduce((s, x) => s + x.parts, 0);
  const totalLabor = services.reduce((s, x) => s + x.labor, 0);
  const subtotal = totalParts + totalLabor;
  const deductible = 250;
  const finalAmount = Math.max(0, subtotal - deductible);

  return (
    <div className="max-w-full sm:max-w-4xl mx-auto p-4">
      {/* Main Heading */}
      <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 text-center sm:text-left">
        Total
      </h2>

      <div className="bg-white border rounded p-4">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row justify-between font-semibold text-gray-700 mb-2 text-base sm:text-lg">
          <span className="mb-1 sm:mb-0">Total</span>
          <span>Requested</span>
        </div>

        {/* Rows */}
        <div className="flex flex-col sm:flex-row justify-between text-gray-500 mb-1 text-sm sm:text-base">
          <span>Total Parts</span>
          <span>${totalParts}</span>
        </div>
        <div className="flex flex-col sm:flex-row justify-between text-gray-500 mb-1 text-sm sm:text-base">
          <span>Total Labor</span>
          <span>${totalLabor}</span>
        </div>
        <div className="flex flex-col sm:flex-row justify-between text-gray-500 mb-1 text-sm sm:text-base">
          <span>Subtotal</span>
          <span>${subtotal}</span>
        </div>
        <div className="flex flex-col sm:flex-row justify-between text-gray-500 mb-1 text-sm sm:text-base">
          <span>Deductible</span>
          <span>${deductible}</span>
        </div>

        <hr className="my-2 border-gray-300" />

        {/* Final Total */}
        <div className="flex flex-col sm:flex-row justify-between font-semibold text-lg sm:text-xl">
          <span>Total</span>
          <span>${finalAmount}</span>
        </div>
      </div>
    </div>
  );
}
