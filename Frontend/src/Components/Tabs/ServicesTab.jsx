import React, { useState } from "react";

const servicesData = [
  {
    id: 1,
    title: "Engine Overheating",
    price: 240,
    detailsText: "Complaint, Cause, Correction",
    subServices: [
      {
        id: 2,
        title: "Cooling System Repair",
        parts: [
          { partNumber: "12345678AA", partName: "Radiator", qty: 1, wtyMo: 24, wtyMiles: 50000, cost: 500, tax: 75 },
          { partNumber: "87654321BB", partName: "Coolant", qty: 3, wtyMo: 12, wtyMiles: 30000, cost: 30, tax: 4.5 },
        ],
        labor: [
          { description: "Senior Engineer's Labor", menu: true, hours: 4, rate: 60, taxPct: 15, tax: 45 },
          { description: "Engineer's Labor", menu: false, hours: 5, rate: 50, taxPct: 15, tax: 30 },
        ],
      },
      {
        id: 3,
        title: "Thermostat Replacement",
      },
    ],
  },
  {
    id: 4,
    title: "Brake System Issue",
    price: 240,
    detailsText: "Complaint, Cause, Correction",
  },
];

function ServicesTab() {
  const [openServiceId, setOpenServiceId] = useState(null);
  const [openSubServiceId, setOpenSubServiceId] = useState(null);

  const toggleService = (id) => {
    setOpenServiceId(openServiceId === id ? null : id);
    setOpenSubServiceId(null);
  };

  const toggleSubService = (id) => {
    setOpenSubServiceId(openSubServiceId === id ? null : id);
  };

  return (
    <div className="p-4 max-w-5xl mx-auto space-y-4">
      <h2 className="text-xl sm:text-2xl font-bold mb-4">Services $1,450.00</h2>
      <div className="space-y-2">
        {servicesData.map((service) => (
          <div key={service.id} className="border rounded">
            {/* Service Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-gray-100 hover:bg-gray-200 p-2">
              <button
                onClick={() => toggleService(service.id)}
                className="flex-1 text-left flex justify-between items-center w-full"
              >
                <span className="text-sm sm:text-base font-medium">{service.title}</span>
                <span className="ml-2 text-gray-600">{service.price ? `$${service.price}` : ""}</span>
                <span className="ml-2">{openServiceId === service.id ? "−" : "+"}</span>
              </button>

              {service.detailsText && (
                <span className="mt-2 sm:mt-0 sm:ml-4 text-xs sm:text-sm font-medium text-gray-700">
                  {service.detailsText}
                </span>
              )}
            </div>

            {/* SubServices */}
            {openServiceId === service.id && service.subServices && (
              <div className="p-2 bg-white space-y-2">
                {service.subServices.map((sub) => (
                  <div key={sub.id} className="border-t pt-2">
                    <button
                      onClick={() => toggleSubService(sub.id)}
                      className="w-full text-left p-2 flex justify-between items-center bg-gray-50 hover:bg-gray-100"
                    >
                      <span className="text-sm sm:text-base">{sub.title}</span>
                      <span>{openSubServiceId === sub.id ? "−" : "+"}</span>
                    </button>

                    {openSubServiceId === sub.id && (
                      <div className="p-2 bg-gray-50 space-y-4">
                        {/* Parts Table */}
                        {sub.parts && (
                          <div className="overflow-x-auto">
                            <h3 className="font-semibold mb-2 text-sm sm:text-base">PARTS</h3>
                            <table className="min-w-full border text-xs sm:text-sm">
                              <thead>
                                <tr className="bg-gray-50">
                                  <th className="border px-2 py-1">PART NUMBER</th>
                                  <th className="border px-2 py-1">PART NAME</th>
                                  <th className="border px-2 py-1">QTY</th>
                                  <th className="border px-2 py-1">WTY MO</th>
                                  <th className="border px-2 py-1">WTY MILES</th>
                                  <th className="border px-2 py-1">COST PER</th>
                                  <th className="border px-2 py-1">TAX PER</th>
                                </tr>
                              </thead>
                              <tbody>
                                {sub.parts.map((part, idx) => (
                                  <tr key={idx}>
                                    <td className="border px-2 py-1">{part.partNumber}</td>
                                    <td className="border px-2 py-1">{part.partName}</td>
                                    <td className="border px-2 py-1">{part.qty}</td>
                                    <td className="border px-2 py-1">{part.wtyMo}</td>
                                    <td className="border px-2 py-1">{part.wtyMiles}</td>
                                    <td className="border px-2 py-1">${part.cost}</td>
                                    <td className="border px-2 py-1">${part.tax}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}

                        {/* Labor Table */}
                        {sub.labor && (
                          <div className="overflow-x-auto">
                            <h3 className="font-semibold mb-2 text-sm sm:text-base">LABOR</h3>
                            <table className="min-w-full border text-xs sm:text-sm">
                              <thead>
                                <tr className="bg-gray-50">
                                  <th className="border px-2 py-1">DESCRIPTION</th>
                                  <th className="border px-2 py-1">MENU</th>
                                  <th className="border px-2 py-1">HOURS</th>
                                  <th className="border px-2 py-1">RATE</th>
                                  <th className="border px-2 py-1">TAX (%)</th>
                                  <th className="border px-2 py-1">TAX PER</th>
                                </tr>
                              </thead>
                              <tbody>
                                {sub.labor.map((lab, idx) => (
                                  <tr key={idx}>
                                    <td className="border px-2 py-1">{lab.description}</td>
                                    <td className="border px-2 py-1 text-center">{lab.menu ? "✓" : ""}</td>
                                    <td className="border px-2 py-1">{lab.hours}</td>
                                    <td className="border px-2 py-1">${lab.rate}</td>
                                    <td className="border px-2 py-1">{lab.taxPct}%</td>
                                    <td className="border px-2 py-1">${lab.tax}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ServicesTab;
