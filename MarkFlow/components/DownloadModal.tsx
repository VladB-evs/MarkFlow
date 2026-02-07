
import React, { useState } from 'react';
import { X, FileText, FileDown, Type, CheckCircle2, Loader2 } from 'lucide-react';
import { marked } from 'https://cdn.jsdelivr.net/npm/marked/lib/marked.esm.js';

interface DownloadModalProps {
  content: string;
  onClose: () => void;
}

const DownloadModal: React.FC<DownloadModalProps> = ({ content, onClose }) => {
  const [filename, setFilename] = useState('document');
  const [isExporting, setIsExporting] = useState(false);
  const [exportType, setExportType] = useState<'pdf' | 'docx' | null>(null);

  const generateHtmlContent = () => {
    // @ts-ignore
    const rawHtml = marked.parse(content || '');
    return `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; padding: 40px; max-width: 800px; margin: auto;">
        ${rawHtml}
      </div>
    `;
  };

  const downloadPDF = async () => {
    setIsExporting(true);
    setExportType('pdf');
    try {
      // Dynamically load html2pdf.js for client-side export
      const html2pdf = (await import('https://esm.sh/html2pdf.js@0.10.1')).default;
      
      const element = document.createElement('div');
      element.innerHTML = generateHtmlContent();
      
      const opt = {
        margin: 10,
        filename: `${filename}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      await html2pdf().from(element).set(opt).save();
      onClose();
    } catch (err) {
      console.error('PDF Export failed:', err);
      alert('PDF generation failed. Please try again.');
    } finally {
      setIsExporting(false);
      setExportType(null);
    }
  };

  const downloadDOCX = () => {
    setIsExporting(true);
    setExportType('docx');
    
    // For browser-only high-compatibility DOCX, we use a Blob with the Word MIME type 
    // and encapsulated HTML. This works natively in Word, Google Docs, and Pages.
    try {
      const html = generateHtmlContent();
      const header = "<html xmlns:o='urn:schemas-microsoft-com:office:office' "+
            "xmlns:w='urn:schemas-microsoft-com:office:word' "+
            "xmlns='http://www.w3.org/TR/REC-html40'>"+
            "<head><meta charset='utf-8'><title>Export HTML to Doc</title></head><body>";
      const footer = "</body></html>";
      const sourceHTML = header + html + footer;
      
      const blob = new Blob(['\ufeff', sourceHTML], {
        type: 'application/msword'
      });
      
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${filename}.doc`; // .doc is widely supported for this format
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      setTimeout(() => {
        setIsExporting(false);
        setExportType(null);
        onClose();
      }, 500);
    } catch (err) {
      console.error('DOCX Export failed:', err);
      setIsExporting(false);
      setExportType(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
              <FileDown size={20} />
            </div>
            <h2 className="text-lg font-bold text-gray-900">Export Studio</h2>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-all">
            <X size={20} />
          </button>
        </div>

        <div className="p-8 space-y-8">
          {/* Filename Input */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
              <Type size={14} />
              Filename
            </label>
            <div className="relative group">
              <input 
                type="text" 
                value={filename}
                onChange={(e) => setFilename(e.target.value)}
                placeholder="Enter filename..."
                className="w-full px-5 py-4 bg-gray-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white rounded-2xl outline-none transition-all text-gray-900 font-medium text-lg placeholder:text-gray-300 shadow-inner"
                autoFocus
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none group-focus-within:text-indigo-200 transition-colors">
                {filename ? `.${exportType || '...'}` : ''}
              </div>
            </div>
          </div>

          {/* Export Options */}
          <div className="grid grid-cols-2 gap-4">
            <button 
              disabled={isExporting}
              onClick={downloadPDF}
              className={`relative group flex flex-col items-center justify-center p-8 rounded-3xl border-2 transition-all overflow-hidden ${isExporting && exportType === 'pdf' ? 'border-indigo-500 bg-indigo-50' : 'border-gray-100 hover:border-indigo-200 hover:bg-gray-50'}`}
            >
              {isExporting && exportType === 'pdf' ? (
                <Loader2 className="animate-spin text-indigo-600 mb-4" size={32} />
              ) : (
                <FileText className="text-red-500 mb-4 group-hover:scale-110 transition-transform" size={32} />
              )}
              <span className="font-bold text-gray-900">Portable PDF</span>
              <span className="text-xs text-gray-400 mt-1">Best for viewing</span>
              {exportType === 'pdf' && <div className="absolute top-3 right-3 text-indigo-600"><CheckCircle2 size={16} /></div>}
            </button>

            <button 
              disabled={isExporting}
              onClick={downloadDOCX}
              className={`relative group flex flex-col items-center justify-center p-8 rounded-3xl border-2 transition-all overflow-hidden ${isExporting && exportType === 'docx' ? 'border-indigo-500 bg-indigo-50' : 'border-gray-100 hover:border-indigo-200 hover:bg-gray-50'}`}
            >
               {isExporting && exportType === 'docx' ? (
                <Loader2 className="animate-spin text-indigo-600 mb-4" size={32} />
              ) : (
                <div className="mb-4 bg-blue-600 p-2 rounded-lg group-hover:scale-110 transition-transform">
                  <span className="text-white font-black text-xl leading-none">W</span>
                </div>
              )}
              <span className="font-bold text-gray-900">Word DOCX</span>
              <span className="text-xs text-gray-400 mt-1">Best for editing</span>
              {exportType === 'docx' && <div className="absolute top-3 right-3 text-indigo-600"><CheckCircle2 size={16} /></div>}
            </button>
          </div>

          <p className="text-center text-[11px] text-gray-400 leading-relaxed max-w-xs mx-auto">
            MarkFlow preserves your formatting, tables, and code blocks for a seamless transition to professional software.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DownloadModal;
