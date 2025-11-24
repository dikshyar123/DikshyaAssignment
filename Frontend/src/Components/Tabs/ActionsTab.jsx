import React from 'react';
import SupportChat from '../Chat/SupportChat';
import NotesBox from '../Notes/NotesBox';
import FileUpload from '../Upload/FileUpload';

export default function ActionsTab() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {/* Support Chat */}
      <div className="col-span-1">
        <SupportChat />
      </div>

      {/* Notes Box */}
      <div className="col-span-1 sm:col-span-1 lg:col-span-1">
        <NotesBox />
      </div>

      {/* File Upload */}
      <div className="col-span-1 sm:col-span-2 lg:col-span-1">
        <FileUpload />
      </div>
    </div>
  );
}
