
import React from 'react';
import type { FileItem as FileItemType } from '../types';
import { Icon } from './Icon';

interface FileItemProps {
  file: FileItemType;
}

export const FileItem: React.FC<FileItemProps> = ({ file }) => {
  return (
    <div className="grid grid-cols-12 items-center gap-x-6 p-3 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 cursor-pointer transition-colors duration-150">
        <div className="col-span-12 sm:col-span-6 flex items-center">
            <Icon name={file.type} className="h-6 w-6 mr-4 flex-shrink-0 text-blue-500" />
            <span className="truncate text-sm font-medium text-gray-800 dark:text-gray-200">{file.name}</span>
        </div>
        <div className="hidden sm:block col-span-3 text-right text-sm text-gray-500 dark:text-gray-400">{file.size}</div>
        <div className="hidden sm:block col-span-3 text-right text-sm text-gray-500 dark:text-gray-400">{file.modifiedDate}</div>
    </div>
  );
};
