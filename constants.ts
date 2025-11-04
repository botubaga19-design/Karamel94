
import type { FileItem, SidebarLink } from './types';
import { FileType } from './types';

export const SIDEBAR_LINKS: SidebarLink[] = [
  { name: 'My Files', icon: 'folder' },
  { name: 'Shared with me', icon: 'users' },
  { name: 'Recent', icon: 'clock' },
  { name: 'Starred', icon: 'star' },
  { name: 'Trash', icon: 'trash' },
];

export const MOCK_FILES: FileItem[] = [
  {
    id: '1',
    name: 'Project Alpha',
    type: FileType.Folder,
    size: '1.2 GB',
    modifiedDate: '2023-10-26',
  },
  {
    id: '2',
    name: 'Vacation Photos',
    type: FileType.Folder,
    size: '512 MB',
    modifiedDate: '2023-10-25',
  },
  {
    id: '3',
    name: 'Annual-Report.pdf',
    type: FileType.Document,
    size: '12.5 MB',
    modifiedDate: '2023-10-24',
  },
  {
    id: '4',
    name: 'brand-logo.png',
    type: FileType.Image,
    size: '850 KB',
    modifiedDate: '2023-10-22',
  },
  {
    id: '5',
    name: 'Marketing-Video.mp4',
    type: FileType.Video,
    size: '256 MB',
    modifiedDate: '2023-10-20',
  },
  {
    id: '6',
    name: 'Client-Meeting-Notes.docx',
    type: FileType.Document,
    size: '2.1 MB',
    modifiedDate: '2023-10-19',
  },
    {
    id: '7',
    name: 'Soundtrack.mp3',
    type: FileType.Audio,
    size: '4.8 MB',
    modifiedDate: '2023-10-18',
  },
  {
    id: '8',
    name: 'Archived Files',
    type: FileType.Folder,
    size: '10.5 GB',
    modifiedDate: '2023-09-01',
  },
];
