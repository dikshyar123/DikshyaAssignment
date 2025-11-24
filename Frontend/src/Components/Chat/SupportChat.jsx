import React from 'react';

export default function SupportChat() {
  return (
    <div className="bg-white border rounded p-3 sm:p-4 w-full max-w-full">
      <div className="font-medium mb-2 text-sm sm:text-base">Support Chat</div>
      <div className="text-xs sm:text-sm text-gray-500 mb-3">
        Do you have any questions or additional notes about this Claim? Write it here
      </div>
      <textarea
        placeholder="Type your message..."
        className="w-full border rounded p-2 sm:p-3 h-[100px] sm:h-[110px] text-xs sm:text-sm resize-none"
      ></textarea>
    </div>
  );
}
