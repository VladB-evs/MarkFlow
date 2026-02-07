
import React, { useState, useCallback, useRef } from 'react';
import { 
  Feather, 
  Split, 
  Eye, 
  Edit3, 
  Download, 
  Copy, 
  Trash2,
  Check,
  Menu,
  X,
  HardDrive,
  Info
} from 'lucide-react';
import { marked } from 'https://cdn.jsdelivr.net/npm/marked/lib/marked.esm.js';
import MarkdownEditor from './components/MarkdownEditor';
import MarkdownPreview from './components/MarkdownPreview';
import InfoModal from './components/InfoModal';
import DownloadModal from './components/DownloadModal';
import { ViewMode } from './types';

const INITIAL_MARKDOWN = `# Welcome to MarkFlow 🚀

MarkFlow is a professional-grade Markdown studio designed for developers, writers, and content creators.

---

## Key Features

- **Live Preview**: See your rich text as you type.

- **Privacy First**: Everything runs in your browser. No data leaves your machine.

---

### Code Example

\`\`\`javascript
function helloWorld() {
  console.log("Hello from MarkFlow!");
}
\`\`\`

---

### Table Support

| Feature | Status |
| :--- | :--- |
| Live Preview | ✅ Done |
| Local Processing | ✅ Integrated |
| Export to HTML | 🚀 Ready |

---

Try selecting text on the left to see it highlighted on the right!
`;

const App: React.FC = () => {
  const [content, setContent] = useState(INITIAL_MARKDOWN);
  const [viewMode, setViewMode] = useState<ViewMode>('split');
  const [isCopied, setIsCopied] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);
  const [selectedText, setSelectedText] = useState('');
  
  const editorRef = useRef<HTMLTextAreaElement>(null);

  const handleCopy = useCallback(async () => {
    try {
      // @ts-ignore
      const html = marked.parse(content || '');
      
      const richHtml = `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #374151;">
          ${html}
        </div>
      `;

      const typeHtml = 'text/html';
      const typePlain = 'text/plain';
      const blobHtml = new Blob([richHtml], { type: typeHtml });
      const blobPlain = new Blob([content], { type: typePlain });

      const data = [
        new ClipboardItem({
          [typeHtml]: blobHtml,
          [typePlain]: blobPlain,
        })
      ];

      await navigator.clipboard.write(data);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy rich text:', err);
      navigator.clipboard.writeText(content);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  }, [content]);

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Header */}
      <header className="h-16 border-b border-gray-200 bg-white px-4 md:px-6 flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg text-white shadow-lg shadow-indigo-200">
            <Feather size={20} />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900 hidden sm:block">MarkFlow</h1>
        </div>

        <div className="hidden md:flex items-center bg-gray-100 p-1 rounded-xl">
          <button 
            onClick={() => setViewMode('editor')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${viewMode === 'editor' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
          >
            <Edit3 size={16} />
            Editor
          </button>
          <button 
            onClick={() => setViewMode('split')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${viewMode === 'split' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
          >
            <Split size={16} />
            Split
          </button>
          <button 
            onClick={() => setViewMode('preview')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${viewMode === 'preview' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
          >
            <Eye size={16} />
            Preview
          </button>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <button 
            onClick={() => setIsInfoOpen(true)}
            className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-gray-100 rounded-xl transition-all"
            title="About MarkFlow"
          >
            <Info size={20} />
          </button>

          <div className="h-6 w-[1px] bg-gray-200 mx-1 hidden sm:block"></div>

          <button 
            onClick={handleCopy}
            title="Copy as Rich Text"
            className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-gray-100 rounded-xl transition-all"
          >
            {isCopied ? <Check size={20} className="text-green-500" /> : <Copy size={20} />}
          </button>
          
          <button 
            onClick={() => setIsDownloadOpen(true)}
            title="Export Document"
            className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-gray-100 rounded-xl transition-all"
          >
            <Download size={20} />
          </button>

          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-xl"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden relative">
        <div className={`flex flex-1 overflow-hidden h-full ${viewMode === 'split' ? 'divide-x divide-gray-200' : ''}`}>
          
          {/* Editor Column */}
          {(viewMode === 'editor' || viewMode === 'split') && (
            <div className={`flex-1 h-full flex flex-col transition-all duration-300 ${viewMode === 'split' ? 'w-1/2' : 'w-full'}`}>
              <div className="h-8 bg-gray-50 border-b border-gray-100 flex items-center px-4 justify-between">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Editor</span>
                <button 
                  onClick={() => setContent('')}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                  title="Clear all"
                >
                  <Trash2 size={12} />
                </button>
              </div>
              <div className="flex-1 overflow-hidden">
                <MarkdownEditor 
                  content={content} 
                  onChange={setContent} 
                  onSelect={setSelectedText}
                  textareaRef={editorRef}
                />
              </div>
            </div>
          )}

          {/* Preview Column */}
          {(viewMode === 'preview' || viewMode === 'split') && (
            <div className={`flex-1 h-full flex flex-col bg-white transition-all duration-300 ${viewMode === 'split' ? 'w-1/2' : 'w-full'}`}>
              <div className="h-8 bg-gray-50 border-b border-gray-100 flex items-center px-4">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Rich Text Preview</span>
              </div>
              <div className="flex-1 overflow-y-auto px-6 py-8">
                <div className="max-w-3xl mx-auto">
                  <MarkdownPreview 
                    content={content} 
                    highlightText={selectedText}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {isInfoOpen && <InfoModal onClose={() => setIsInfoOpen(false)} />}
      {isDownloadOpen && <DownloadModal content={content} onClose={() => setIsDownloadOpen(false)} />}

      <footer className="h-8 bg-gray-50 border-t border-gray-200 px-4 flex items-center justify-between text-[11px] text-gray-500">
        <div className="flex items-center gap-4">
          <span>{content.length} characters</span>
          <span>{content.trim() === '' ? 0 : content.trim().split(/\s+/).length} words</span>
          <span>{content.split('\n').length} lines</span>
        </div>
        <div className="flex items-center gap-2">
          <HardDrive size={12} className="text-indigo-500" />
          <span className="font-medium">100% Local Execution • No Data Uploads</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
