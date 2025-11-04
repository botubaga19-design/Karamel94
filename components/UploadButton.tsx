import React, { useRef } from 'react';
import { Icon } from './Icon';

interface UploadButtonProps {
    onUpload: (files: FileList) => void;
    isUploading?: boolean;
}

export const UploadButton: React.FC<UploadButtonProps> = ({ onUpload, isUploading }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleClick = () => {
        if (isUploading) return;
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files.length > 0) {
            onUpload(event.target.files);
            // Reset the input value to allow uploading the same file again
            event.target.value = '';
        }
    };
    
    return (
        <div className="fixed bottom-6 right-6 z-20">
            <input
                type="file"
                multiple
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                disabled={isUploading}
            />
            <button
                onClick={handleClick}
                disabled={isUploading}
                className="flex items-center justify-center w-14 h-14 bg-blue-500 text-white rounded-full shadow-lg hover:bg-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800 transition-transform transform hover:scale-105 disabled:bg-blue-400 dark:disabled:bg-blue-700 disabled:cursor-not-allowed"
                aria-label={isUploading ? "Uploading file..." : "Upload file"}
                aria-disabled={isUploading}
            >
                {isUploading ? (
                    <svg className="animate-spin h-7 w-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                ) : (
                    <Icon name="upload" className="w-7 h-7" />
                )}
            </button>
        </div>
    );
};
