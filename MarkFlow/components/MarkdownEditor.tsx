
import React from 'react';
import { 
  Bold, 
  Italic, 
  Heading3, 
  Quote, 
  Code, 
  Link as LinkIcon, 
  List, 
  Table as TableIcon 
} from 'lucide-react';

interface MarkdownEditorProps {
  content: string;
  onChange: (value: string) => void;
  onSelect?: (selected: string) => void;
  textareaRef: React.RefObject<HTMLTextAreaElement>;
}

const MarkdownEditor: React.FC<MarkdownEditorProps> = ({ content, onChange, onSelect, textareaRef }) => {

  const insertText = (before: string, after: string = '') => {
    if (!textareaRef.current) return;
    const start = textareaRef.current.selectionStart;
    const end = textareaRef.current.selectionEnd;
    const selectedText = content.substring(start, end);
    const newText = 
      content.substring(0, start) + 
      before + selectedText + after + 
      content.substring(end);
    
    onChange(newText);
    
    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(
          start + before.length,
          end + before.length
        );
      }
    }, 0);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      insertText('  ');
    }
  };

  const handleSelect = () => {
    if (!textareaRef.current || !onSelect) return;
    const start = textareaRef.current.selectionStart;
    const end = textareaRef.current.selectionEnd;
    if (start !== end) {
      onSelect(content.substring(start, end));
    } else {
      onSelect('');
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-2 p-2.5 bg-white border-b border-gray-200 overflow-x-auto hide-scrollbar sticky top-0 z-20 shadow-sm">
        <button 
          onClick={() => insertText('**', '**')} 
          className="p-2 text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 border border-gray-200 rounded-lg transition-all flex items-center justify-center min-w-[36px]" 
          title="Bold"
        >
          <Bold size={16} />
        </button>
        <button 
          onClick={() => insertText('*', '*')} 
          className="p-2 text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 border border-gray-200 rounded-lg transition-all flex items-center justify-center min-w-[36px]" 
          title="Italic"
        >
          <Italic size={16} />
        </button>
        <button 
          onClick={() => insertText('### ')} 
          className="p-2 text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 border border-gray-200 rounded-lg transition-all flex items-center justify-center min-w-[36px]" 
          title="Heading"
        >
          <Heading3 size={16} />
        </button>
        <button 
          onClick={() => insertText('> ')} 
          className="p-2 text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 border border-gray-200 rounded-lg transition-all flex items-center justify-center min-w-[36px]" 
          title="Quote"
        >
          <Quote size={16} />
        </button>
        <button 
          onClick={() => insertText('`', '`')} 
          className="p-2 text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 border border-gray-200 rounded-lg transition-all flex items-center justify-center min-w-[36px]" 
          title="Code"
        >
          <Code size={16} />
        </button>
        <button 
          onClick={() => insertText('[', '](url)')} 
          className="p-2 text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 border border-gray-200 rounded-lg transition-all flex items-center justify-center min-w-[36px]" 
          title="Link"
        >
          <LinkIcon size={16} />
        </button>
        <button 
          onClick={() => insertText('- ')} 
          className="p-2 text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 border border-gray-200 rounded-lg transition-all flex items-center justify-center min-w-[36px]" 
          title="List"
        >
          <List size={16} />
        </button>
        <button 
          onClick={() => insertText('| Col 1 | Col 2 |\n| :--- | :--- |\n| Data | Data |')} 
          className="p-2 text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 border border-gray-200 rounded-lg transition-all flex items-center justify-center min-w-[36px]" 
          title="Table"
        >
          <TableIcon size={16} />
        </button>
      </div>

      <textarea
        ref={textareaRef}
        value={content}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        onSelect={handleSelect}
        className="flex-1 w-full p-6 font-mono text-sm resize-none focus:outline-none bg-transparent leading-relaxed text-gray-800 h-full selection:bg-indigo-600 selection:text-white"
        placeholder="Start writing markdown..."
        spellCheck={false}
      />
    </div>
  );
};

export default MarkdownEditor;
