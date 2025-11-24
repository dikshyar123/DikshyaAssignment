import React from 'react';
import { Button } from '@mantine/core';

export default function StatusList() {
  const statuses = [
    { 
      id: 1, 
      label: 'Authorized', 
      details: '$120.80 · 24 March 2022 · 10:24 PM', 
      color: 'green',
      action: 'submit' 
    },
    { 
      id: 2, 
      label: 'Pending', 
      details: '$95.25 · 24 March 2022 · 09:30 AM', 
      color: 'orange',
      action: 'waiting' 
    },
  ];

  return (
    <div className="bg-white border rounded p-3 sm:p-4 w-full overflow-x-auto">
      {/* Table Header */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center border-b pb-2 mb-2 font-semibold text-black text-sm sm:text-base whitespace-nowrap">
        <div className="col-span-1 sm:col-span-4">Status</div>
        <div className="col-span-1 sm:col-span-4">Details</div>
        <div className="col-span-1 sm:col-span-4">Additional / Action</div>
      </div>

      {/* Table Rows */}
      {statuses.map((s) => (
        <div key={s.id} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center py-3 border-b last:border-b-0 text-sm sm:text-base">
          {/* Status */}
          <div className="col-span-1 sm:col-span-4 flex items-center gap-2 sm:gap-3">
            <span className={`w-3 h-3 rounded-full ${s.color === 'green' ? 'bg-green-500' : 'bg-orange-400'}`} />
            <span className="font-medium">{s.label}</span>
          </div>

          {/* Details */}
          <div className="col-span-1 sm:col-span-4 text-gray-500 break-words">{s.details}</div>

          {/* Additional / Action */}
          <div className="col-span-1 sm:col-span-4 mt-2 sm:mt-0">
            {s.action === 'submit' && (
              <Button
                variant="filled"
                styles={() => ({
                  root: {
                    backgroundColor: '#241d1d',
                    color: '#fff',
                    padding: '0.4rem 1rem',
                    borderRadius: '0.5rem',
                    fontWeight: 600,
                    fontSize: '0.75rem',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                    transition: 'background-color 0.3s',
                    '&:hover': { backgroundColor: '#1f1818' },
                  },
                })}
                fullWidth
              >
                Submit for Payment
              </Button>
            )}
            {s.action === 'waiting' && (
              <span className="text-gray-500 italic text-sm sm:text-base">Awaiting Approval</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
