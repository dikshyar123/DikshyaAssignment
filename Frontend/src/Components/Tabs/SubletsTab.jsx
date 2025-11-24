import React from "react";

export default function SubletsTab() {
  const items = [
    {
      title: "Tow Service",
      qty: 1,
      costPer: 399,
      requested: 399,
    },
    {
      title: "Uber Reimbursement",
      qty: 2,
      costPer: 50,
      requested: 100,
    },
  ];

  // Calculate total requested for display
  const totalRequested = items.reduce((sum, item) => sum + item.requested, 0);

  return (
    <div className="bg-white rounded-lg p-4 sm:p-6 max-w-5xl mx-auto">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 sm:mb-6">
        <h2 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-0">Sublets</h2>
        <div className="text-lg sm:text-xl font-semibold text-blue-600">
          ${totalRequested}
        </div>
      </div>

      {/* Table Header */}
      <div className="overflow-x-auto">
        <div className="min-w-[400px]">
          <div className="grid grid-cols-4 font-semibold text-xs sm:text-sm text-gray-500 mb-2">
            <div>NAME OF THE SUBLET</div>
            <div>QTY</div>
            <div>COST PER</div>
            <div>REQUESTED</div>
          </div>

          {/* Table Rows */}
          <div className="border border-gray-100 rounded-lg p-2 sm:p-4 bg-gray-50">
            {items.map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-4 text-sm sm:text-base py-2 border-b last:border-b-0"
              >
                <div>{item.title}</div>
                <div>{item.qty}</div>
                <div>${item.costPer}</div>
                <div>${item.requested}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
