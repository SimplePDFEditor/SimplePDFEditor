# PDF Editor - React TypeScript App

A modern, feature-rich PDF editor built with React and TypeScript. Edit PDFs directly in your browser with tools for adding text, drawing, highlighting, and more.

## 🚀 Features

- **Upload PDF Files**: Drag and drop or click to browse PDF files
- **Text Annotations**: Add custom text anywhere on your PDF pages
- **Drawing Tool**: Free-hand drawing with customizable colors
- **Highlight Tool**: Highlight important sections
- **Eraser**: Remove unwanted annotations
- **Multi-page Support**: Navigate through multi-page PDF documents
- **Save & Export**: Download your edited PDF with all annotations
- **Modern UI**: Clean, intuitive interface with responsive design

## 🛠️ Technologies

- **React 18**: Modern React with hooks
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool and dev server
- **react-pdf**: PDF rendering in React
- **pdf-lib**: PDF manipulation and editing
- **CSS3**: Modern styling with custom properties

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

## 🚀 Running the App

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 🔨 Building for Production

Build the app:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## 📖 How to Use

1. **Upload a PDF**: Click the upload area or drag and drop a PDF file
2. **Select a Tool**: Choose from the toolbar on the left:
   - **Select**: Navigate and interact with the PDF
   - **Text**: Click anywhere to add text annotations
   - **Draw**: Click and drag to draw free-hand
   - **Highlight**: Click and drag to create highlights
   - **Eraser**: Click on annotations to remove them
3. **Customize**: Change colors and font sizes from the settings
4. **Navigate Pages**: Use the Previous/Next buttons to move between pages
5. **Save**: Click "Save PDF" to download your edited document

## 🎨 Features Details

### Text Annotation
- Click the text tool, then click anywhere on the PDF
- Enter your text in the prompt
- Customize font size (12px - 32px)
- Choose any color

### Drawing
- Select the draw tool
- Click and drag to draw
- Customize line color
- Smooth, responsive drawing

### Highlighting
- Select the highlight tool
- Click and drag to create a highlight box
- Semi-transparent overlay
- Customizable colors

### Eraser
- Select the eraser tool
- Click on any annotation to remove it
- Quick and easy cleanup

## 📁 Project Structure

```
pdf-editor-app/
├── src/
│   ├── components/
│   │   ├── FileUpload.tsx      # File upload component
│   │   ├── PDFViewer.tsx       # Main PDF viewer with annotations
│   │   └── Toolbar.tsx         # Tool selection and settings
│   ├── types/
│   │   └── pdf.types.ts        # TypeScript type definitions
│   ├── utils/
│   │   └── pdfUtils.ts         # PDF manipulation utilities
│   ├── App.tsx                 # Main application component
│   ├── App.css                 # App styles
│   ├── main.tsx               # Application entry point
│   └── index.css              # Global styles
├── public/
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

MIT License - feel free to use this project for your own purposes.