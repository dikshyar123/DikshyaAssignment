import React, { useState } from 'react';

export default function FileUpload() {
  const [file, setFile] = useState(null);

  return (
    <div className="bg-white border-2 sm:border-4 border-gray-100 border-dashed rounded p-3 sm:p-4 w-full max-w-full">
      <div className="font-medium text-base sm:text-lg mb-2">Files</div>

      <label className="rounded cursor-pointer h-[150px] sm:h-[165px] flex flex-col items-center justify-center p-4 border border-dashed border-gray-300 hover:bg-gray-50 transition">
        <input
          type="file"
          className="hidden"
          onChange={(e) => setFile(e.target.files[0])}
        />
        <div className="text-gray-500 text-xs sm:text-sm text-center">
          Drag and drop any files related to this claim or click here to upload
        </div>
      </label>

      {file && (
        <div className="mt-2 sm:mt-3 text-sm sm:text-base text-gray-700">
          Uploaded: {file.name}
        </div>
      )}
    </div>
  );
}
