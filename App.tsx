import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { FileList } from './components/FileList';
import { MOCK_FILES } from './constants';
import type { FileItem as FileItemType } from './types';
import { FileType } from './types';
import { UploadButton } from './components/UploadButton';

const App: React.FC = () => {
  const [files, setFiles] = useState<FileItemType[]>(MOCK_FILES);
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileType = (fileName: string): FileType => {
    const extension = fileName.split('.').pop()?.toLowerCase();
    switch (extension) {
      case 'jpg':
      case 'jpeg':
      case 'png':
      case 'gif':
        return FileType.Image;
      case 'pdf':
      case 'doc':
      case 'docx':
      case 'txt':
        return FileType.Document;
      case 'mp4':
      case 'avi':
      case 'mov':
        return FileType.Video;
      case 'mp3':
      case 'wav':
        return FileType.Audio;
      default:
        return FileType.Generic;
    }
  };

  const handleFileUpload = useCallback(async (uploadedFiles: FileList) => {
    setIsUploading(true);
    const newFiles: FileItemType[] = [];

    for (const file of Array.from(uploadedFiles)) {
      const formData = new FormData();
      formData.append('file', file);

      try {
        const response = await fetch('http://localhost:5000/upload', {
          method: 'POST',
          body: formData,
        });

        if (response.ok) {
          console.log(`File ${file.name} uploaded successfully.`);
          newFiles.push({
            id: `file-${Date.now()}-${Math.random()}`,
            name: file.name,
            type: getFileType(file.name),
            size: formatFileSize(file.size),
            modifiedDate: new Date().toLocaleDateString(),
          });
        } else {
          console.error(`Failed to upload ${file.name}:`, await response.text());
          // Ideally, show an error to the user via a toast notification or similar.
        }
      } catch (error) {
        console.error(`Error uploading ${file.name}:`, error);
        // Handle network errors, etc.
      }
    }

    if (newFiles.length > 0) {
        setFiles(prevFiles => [...newFiles, ...prevFiles]);
    }
    setIsUploading(false);
  }, []);

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 font-sans">
      <Sidebar isSidebarOpen={isSidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(!isSidebarOpen)} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 dark:bg-gray-800 p-4 sm:p-6 md:p-8">
          <FileList files={files} />
        </main>
      </div>
      <UploadButton onUpload={handleFileUpload} isUploading={isUploading} />
    </div>
  );
};

export default App;
