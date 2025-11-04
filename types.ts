
export enum FileType {
  Folder = 'folder',
  Image = 'image',
  Document = 'document',
  Video = 'video',
  Audio = 'audio',
  Generic = 'generic',
}

export interface FileItem {
  id: string;
  name: string;
  type: FileType;
  size: string;
  modifiedDate: string;
}

export interface SidebarLink {
    name: string;
    icon: string;
}
