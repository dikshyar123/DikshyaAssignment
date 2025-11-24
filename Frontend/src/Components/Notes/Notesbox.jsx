import React from 'react';

export default function NotesBox() {
  return (
    <div className="bg-white border rounded p-3 sm:p-4 w-full max-w-full">
      <div className="font-medium text-base sm:text-lg mb-2">Notes</div>
      <textarea
        placeholder="You can write any notes here."
        className="w-full border bg-gray-50 rounded p-2 text-sm sm:text-base resize-none"
        rows={6}
      ></textarea>
    </div>
  );
}
