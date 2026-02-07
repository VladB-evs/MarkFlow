
import React from 'react';
import { marked } from 'https://cdn.jsdelivr.net/npm/marked/lib/marked.esm.js';

interface MarkdownPreviewProps {
  content: string;
  highlightText?: string;
}

const MarkdownPreview: React.FC<MarkdownPreviewProps> = ({ content, highlightText }) => {
  const getHtml = () => {
    try {
      // @ts-ignore - Using marked from CDN
      let html = marked.parse(content || '');
      
      // Simple highlighting logic: wrap instances of highlightText in <mark>
      // We only do this if highlightText is significant (length > 1) to avoid flashing
      if (highlightText && highlightText.trim().length > 1) {
        // Escape special regex characters in the search term
        const escaped = highlightText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(`(${escaped})`, 'gi');
        
        // This is a naive replacement. In a production environment, 
        // one should traverse text nodes to avoid breaking HTML tags.
        // But for a Markdown preview where text is usually simple, this works well.
        html = html.replace(regex, '<mark class="bg-indigo-100 text-indigo-900 rounded px-0.5">$1</mark>');
      }
      
      return { __html: html };
    } catch (e) {
      return { __html: '<p class="text-red-500">Error rendering markdown</p>' };
    }
  };

  return (
    <div 
      className="markdown-body prose prose-indigo max-w-none text-gray-800"
      dangerouslySetInnerHTML={getHtml()}
    />
  );
};

export default MarkdownPreview;
