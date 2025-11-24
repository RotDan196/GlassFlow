export enum FileType {
  PDF = 'PDF',
  IMAGE = 'IMAGE',
  DOC = 'DOC',
  UNKNOWN = 'UNKNOWN'
}

export interface StoredFile {
  id: string;
  name: string;
  type: FileType;
  size: string;
  uploadDate: string;
  url?: string; // In a real app, this is the Firebase Storage URL
  summary?: string; // AI Summary
  tags?: string[];
}

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  FILES = 'FILES',
  SETTINGS = 'SETTINGS'
}