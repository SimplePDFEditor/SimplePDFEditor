import React, { useState, useCallback } from 'react';
import Toolbar from './components/Toolbar';
import PDFViewer from './components/PDFViewer';
import FileUpload from './components/FileUpload';
import { Annotation, Tool } from './types/pdf.types';
import { loadPDFFromFile, savePDFWithAnnotations, downloadPDF } from './utils/pdfUtils';
import './App.css';

const App: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [pdfBytes, setPdfBytes] = useState<ArrayBuffer | null>(null);
  const [numPages, setNumPages] = useState<number>(0);
  const [annotations, setAnnotations] = useState<Annotation[]>([]);
  const [currentTool, setCurrentTool] = useState<Tool>('select');
  const [currentColor, setCurrentColor] = useState<string>('#000000');
  const [currentFontSize, setCurrentFontSize] = useState<number>(16);

  const handleFileSelect = useCallback(async (selectedFile: File) => {
    setFile(selectedFile);
    const bytes = await loadPDFFromFile(selectedFile);
    setPdfBytes(bytes);
    setAnnotations([]);
  }, []);

  const handleSave = useCallback(async () => {
    if (!pdfBytes) return;

    try {
      const modifiedPdfBytes = await savePDFWithAnnotations(pdfBytes, annotations);
      const filename = file?.name.replace('.pdf', '_edited.pdf') || 'edited.pdf';
      downloadPDF(modifiedPdfBytes, filename);
    } catch (error) {
      console.error('Error saving PDF:', error);
      alert('Failed to save PDF. Please try again.');
    }
  }, [pdfBytes, annotations, file]);

  const handleClear = useCallback(() => {
    if (window.confirm('Are you sure you want to clear all annotations?')) {
      setAnnotations([]);
    }
  }, []);

  const handleNewFile = useCallback(() => {
    setFile(null);
    setPdfBytes(null);
    setAnnotations([]);
    setNumPages(0);
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="logo">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <polyline points="14 2 14 8 20 8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <line x1="12" y1="18" x2="12" y2="12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <line x1="9" y1="15" x2="15" y2="15" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <h1>PDF Editor</h1>
          </div>
          {file && (
            <div className="header-actions">
              <span className="file-name">{file.name}</span>
              <button className="new-file-button" onClick={handleNewFile}>
                New File
              </button>
            </div>
          )}
        </div>
      </header>

      <div className="app-content">
        {!file ? (
          <div className="upload-container">
            <FileUpload onFileSelect={handleFileSelect} />
          </div>
        ) : (
          <>
            <Toolbar
              currentTool={currentTool}
              onToolChange={setCurrentTool}
              onColorChange={setCurrentColor}
              onFontSizeChange={setCurrentFontSize}
              currentColor={currentColor}
              currentFontSize={currentFontSize}
              onSave={handleSave}
              onClear={handleClear}
              hasAnnotations={annotations.length > 0}
            />
            <PDFViewer
              file={file}
              currentTool={currentTool}
              currentColor={currentColor}
              currentFontSize={currentFontSize}
              annotations={annotations}
              onAnnotationsChange={setAnnotations}
              onNumPagesChange={setNumPages}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default App;
