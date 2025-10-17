import React, { useState, useRef, useEffect } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { Annotation, Tool } from '../types/pdf.types';
import './PDFViewer.css';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

// Configure PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface PDFViewerProps {
  file: File | null;
  currentTool: Tool;
  currentColor: string;
  currentFontSize: number;
  annotations: Annotation[];
  onAnnotationsChange: (annotations: Annotation[]) => void;
  onNumPagesChange: (numPages: number) => void;
}

const PDFViewer: React.FC<PDFViewerProps> = ({
  file,
  currentTool,
  currentColor,
  currentFontSize,
  annotations,
  onAnnotationsChange,
  onNumPagesChange,
}) => {
  const [numPages, setNumPages] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentPoints, setCurrentPoints] = useState<{ x: number; y: number }[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (canvasRef.current && containerRef.current) {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      redrawAnnotations();
    }
  }, [annotations, currentPage]);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    onNumPagesChange(numPages);
  };

  const redrawAnnotations = () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const pageAnnotations = annotations.filter(a => a.page === currentPage - 1);
    
    pageAnnotations.forEach(annotation => {
      ctx.strokeStyle = annotation.color || currentColor;
      ctx.fillStyle = annotation.color || currentColor;
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (annotation.type === 'text' && annotation.content) {
        ctx.font = `${annotation.fontSize || 16}px Arial`;
        ctx.fillText(annotation.content, annotation.x, annotation.y);
      } else if (annotation.type === 'drawing' && annotation.points && annotation.points.length > 1) {
        ctx.beginPath();
        ctx.moveTo(annotation.points[0].x, annotation.points[0].y);
        annotation.points.forEach(point => {
          ctx.lineTo(point.x, point.y);
        });
        ctx.stroke();
      } else if (annotation.type === 'highlight' && annotation.width && annotation.height) {
        ctx.globalAlpha = 0.3;
        ctx.fillRect(annotation.x, annotation.y, annotation.width, annotation.height);
        ctx.globalAlpha = 1.0;
      }
    });
  };

  const handleCanvasMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (currentTool === 'text') {
      const text = prompt('Enter text:');
      if (text) {
        const newAnnotation: Annotation = {
          id: Date.now().toString(),
          type: 'text',
          page: currentPage - 1,
          x,
          y,
          content: text,
          color: currentColor,
          fontSize: currentFontSize,
        };
        onAnnotationsChange([...annotations, newAnnotation]);
      }
    } else if (currentTool === 'draw') {
      setIsDrawing(true);
      setCurrentPoints([{ x, y }]);
    } else if (currentTool === 'highlight') {
      setIsDrawing(true);
      setCurrentPoints([{ x, y }]);
    } else if (currentTool === 'erase') {
      const newAnnotations = annotations.filter(annotation => {
        if (annotation.page !== currentPage - 1) return true;
        const distance = Math.sqrt(
          Math.pow(annotation.x - x, 2) + Math.pow(annotation.y - y, 2)
        );
        return distance > 20;
      });
      onAnnotationsChange(newAnnotations);
    }
  };

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (currentTool === 'draw') {
      setCurrentPoints([...currentPoints, { x, y }]);
      
      const ctx = canvasRef.current.getContext('2d');
      if (ctx && currentPoints.length > 0) {
        redrawAnnotations();
        ctx.strokeStyle = currentColor;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(currentPoints[0].x, currentPoints[0].y);
        [...currentPoints, { x, y }].forEach(point => {
          ctx.lineTo(point.x, point.y);
        });
        ctx.stroke();
      }
    }
  };

  const handleCanvasMouseUp = () => {
    if (isDrawing) {
      if (currentTool === 'draw' && currentPoints.length > 1) {
        const newAnnotation: Annotation = {
          id: Date.now().toString(),
          type: 'drawing',
          page: currentPage - 1,
          x: currentPoints[0].x,
          y: currentPoints[0].y,
          points: currentPoints,
          color: currentColor,
        };
        onAnnotationsChange([...annotations, newAnnotation]);
      } else if (currentTool === 'highlight' && currentPoints.length > 0) {
        const startPoint = currentPoints[0];
        const endPoint = currentPoints[currentPoints.length - 1];
        const newAnnotation: Annotation = {
          id: Date.now().toString(),
          type: 'highlight',
          page: currentPage - 1,
          x: Math.min(startPoint.x, endPoint.x),
          y: Math.min(startPoint.y, endPoint.y),
          width: Math.abs(endPoint.x - startPoint.x),
          height: Math.abs(endPoint.y - startPoint.y),
          color: currentColor,
        };
        onAnnotationsChange([...annotations, newAnnotation]);
      }
      setIsDrawing(false);
      setCurrentPoints([]);
    }
  };

  if (!file) {
    return (
      <div className="pdf-viewer-empty">
        <div className="empty-state">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <polyline points="14 2 14 8 20 8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <h2>No PDF loaded</h2>
          <p>Upload a PDF file to get started with editing</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pdf-viewer">
      <div className="pdf-controls">
        <button
          onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
          disabled={currentPage <= 1}
          className="page-button"
        >
          Previous
        </button>
        <span className="page-info">
          Page {currentPage} of {numPages}
        </span>
        <button
          onClick={() => setCurrentPage(Math.min(numPages, currentPage + 1))}
          disabled={currentPage >= numPages}
          className="page-button"
        >
          Next
        </button>
      </div>

      <div className="pdf-content" ref={containerRef}>
        <Document
          file={file}
          onLoadSuccess={onDocumentLoadSuccess}
          className="pdf-document"
        >
          <Page pageNumber={currentPage} className="pdf-page" />
        </Document>
        <canvas
          ref={canvasRef}
          className="annotation-canvas"
          onMouseDown={handleCanvasMouseDown}
          onMouseMove={handleCanvasMouseMove}
          onMouseUp={handleCanvasMouseUp}
          onMouseLeave={handleCanvasMouseUp}
          style={{ cursor: currentTool === 'select' ? 'default' : 'crosshair' }}
        />
      </div>
    </div>
  );
};

export default PDFViewer;
