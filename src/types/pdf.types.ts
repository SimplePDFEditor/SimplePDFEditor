export interface Annotation {
  id: string;
  type: 'text' | 'drawing' | 'highlight';
  page: number;
  x: number;
  y: number;
  width?: number;
  height?: number;
  content?: string;
  color?: string;
  fontSize?: number;
  points?: { x: number; y: number }[];
}

export interface PDFDocument {
  file: File;
  numPages: number;
  annotations: Annotation[];
}

export type Tool = 'select' | 'text' | 'draw' | 'highlight' | 'erase';
