import React from "react";

export default function OtherTab() {
  return (
    <div className="max-w-6xl mx-auto p-4 space-y-6">

      {/* Other Details Section */}
      <div>
        <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3">Other Details</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white shadow-sm text-sm border rounded p-3 text-gray-400">
            Arrived
            <h1 className="text-black font-semibold text-sm sm:text-base">Towed</h1>
          </div>
          <div className="bg-white shadow-sm text-sm border rounded p-3 text-gray-400">
            Commercial Use
            <h1 className="text-black font-semibold text-sm sm:text-base">No</h1>
          </div>
          <div className="bg-white shadow-sm text-sm border rounded p-3 text-gray-400">
            Physical Damage
            <h1 className="text-black font-semibold text-sm sm:text-base">No</h1>
          </div>
          <div className="bg-white shadow-sm text-sm border rounded p-3 text-gray-400">
            Modifications
            <h1 className="text-black font-semibold text-sm sm:text-base">Oversize Wheels</h1>
          </div>
        </div>
      </div>

      {/* Customer Section */}
      <div>
        <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3">Customer</h2>
        <div className="bg-white shadow-xl border rounded-lg p-4 flex flex-col sm:flex-row sm:items-center sm:space-x-6 space-y-4 sm:space-y-0">
          {/* Profile */}
          <img
            src="/src/assets/image/a.jpg"
            alt="Customer"
            className="w-16 h-16 sm:w-14 sm:h-14 rounded-full mx-auto sm:mx-0"
          />
          <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-xs sm:text-sm">
            <div>
              <p className="text-gray-500 uppercase">Contract</p>
              <p className="text-gray-800 font-medium">EADV25020916</p>
            </div>
            <div>
              <p className="text-gray-500 uppercase">Deductible</p>
              <p className="text-gray-800 font-medium">$100</p>
            </div>
            <div>
              <p className="text-gray-500 uppercase">Vehicle</p>
              <p className="text-gray-800 font-medium">2022 DODGE Ram Pickup</p>
            </div>
            <div>
              <p className="text-gray-500 uppercase">Total Claims</p>
              <p className="text-gray-800 font-medium">1</p>
            </div>
            <div>
              <p className="text-gray-500 uppercase">Term</p>
              <p className="text-gray-800 font-medium">60 mo / 100,000 mi</p>
            </div>
            <div>
              <p className="text-gray-500 uppercase">VIN</p>
              <p className="text-gray-800 font-medium">3D7LT5AG1414119811</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
