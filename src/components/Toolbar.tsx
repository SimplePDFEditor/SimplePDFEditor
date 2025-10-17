import React from 'react';
import { Tool } from '../types/pdf.types';
import './Toolbar.css';

interface ToolbarProps {
  currentTool: Tool;
  onToolChange: (tool: Tool) => void;
  onColorChange: (color: string) => void;
  onFontSizeChange: (size: number) => void;
  currentColor: string;
  currentFontSize: number;
  onSave: () => void;
  onClear: () => void;
  hasAnnotations: boolean;
}

const Toolbar: React.FC<ToolbarProps> = ({
  currentTool,
  onToolChange,
  onColorChange,
  onFontSizeChange,
  currentColor,
  currentFontSize,
  onSave,
  onClear,
  hasAnnotations,
}) => {
  return (
    <div className="toolbar">
      <div className="toolbar-section">
        <h3>Tools</h3>
        <div className="tool-buttons">
          <button
            className={`tool-button ${currentTool === 'select' ? 'active' : ''}`}
            onClick={() => onToolChange('select')}
            title="Select"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button
            className={`tool-button ${currentTool === 'text' ? 'active' : ''}`}
            onClick={() => onToolChange('text')}
            title="Add Text"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M4 7V4h16v3M9 20h6M12 4v16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button
            className={`tool-button ${currentTool === 'draw' ? 'active' : ''}`}
            onClick={() => onToolChange('draw')}
            title="Draw"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M12 19l7-7 3 3-7 7-3-3z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button
            className={`tool-button ${currentTool === 'highlight' ? 'active' : ''}`}
            onClick={() => onToolChange('highlight')}
            title="Highlight"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <rect x="3" y="3" width="18" height="18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.3"/>
            </svg>
          </button>
          <button
            className={`tool-button ${currentTool === 'erase' ? 'active' : ''}`}
            onClick={() => onToolChange('erase')}
            title="Eraser"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M20 20H7L3 16l10-10 7 7-4 4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>

      <div className="toolbar-section">
        <h3>Settings</h3>
        <div className="settings">
          <div className="setting-group">
            <label>Color:</label>
            <input
              type="color"
              value={currentColor}
              onChange={(e) => onColorChange(e.target.value)}
              className="color-picker"
            />
          </div>
          {currentTool === 'text' && (
            <div className="setting-group">
              <label>Font Size:</label>
              <select
                value={currentFontSize}
                onChange={(e) => onFontSizeChange(Number(e.target.value))}
                className="font-size-select"
              >
                <option value="12">12px</option>
                <option value="16">16px</option>
                <option value="20">20px</option>
                <option value="24">24px</option>
                <option value="32">32px</option>
              </select>
            </div>
          )}
        </div>
      </div>

      <div className="toolbar-section">
        <h3>Actions</h3>
        <div className="action-buttons">
          <button
            className="action-button clear-button"
            onClick={onClear}
            disabled={!hasAnnotations}
          >
            Clear All
          </button>
          <button
            className="action-button save-button"
            onClick={onSave}
            disabled={!hasAnnotations}
          >
            Save PDF
          </button>
        </div>
      </div>
    </div>
  );
};

export default Toolbar;
