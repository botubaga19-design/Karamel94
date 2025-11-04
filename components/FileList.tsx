
import React from 'react';
import type { FileItem as FileItemType } from '../types';
import { FileItem } from './FileItem';

interface FileListProps {
  files: FileItemType[];
}

export const FileList: React.FC<FileListProps> = ({ files }) => {
  if (files.length === 0) {
    return (
        <div className="text-center py-16">
            <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300">No files found</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">Upload your first file to get started!</p>
        </div>
    )
  }

  return (
    <div>
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6">My Files</h1>
        <div className="hidden sm:grid grid-cols-12 gap-x-6 pb-2 border-b border-gray-200 dark:border-gray-700 text-sm font-semibold text-gray-600 dark:text-gray-400">
            <div className="col-span-6">Name</div>
            <div className="col-span-3 text-right">Size</div>
            <div className="col-span-3 text-right">Last Modified</div>
        </div>
        <div className="space-y-2 mt-2">
            {files.map((file) => (
                <FileItem key={file.id} file={file} />
            ))}
        </div>
    </div>
  );
};
