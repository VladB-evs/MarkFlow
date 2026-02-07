
import React from 'react';
import { X, Linkedin, Github, ShieldCheck, Heart, ExternalLink, Feather } from 'lucide-react';

interface InfoModalProps {
  onClose: () => void;
}

const InfoModal: React.FC<InfoModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="relative h-32 bg-indigo-600 flex items-center justify-center">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
          <div className="flex flex-col items-center gap-2">
            <div className="bg-white p-3 rounded-xl shadow-lg">
              <Feather size={28} className="text-indigo-600" />
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">MarkFlow</h2>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2 underline decoration-indigo-200 decoration-2 underline-offset-4">
              <ShieldCheck size={18} className="text-green-500" />
              Privacy Statement
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              MarkFlow is a strictly client-side application. Everything you type, render, or highlight happens exclusively within your browser's memory. 
              <strong> No data is ever uploaded, stored on a server, or shared with third parties.</strong>
            </p>
          </div>

          <div className="h-[1px] bg-gray-100" />

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Heart size={18} className="text-red-500 fill-red-500" />
              <h3 className="font-bold text-gray-900 text-lg">Created by Vlad Bacila.</h3>
            </div>
            
            <div className="flex flex-col gap-3">
              <a 
                href="https://www.linkedin.com/in/vlad-bacila/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 bg-indigo-50 border border-indigo-200 text-indigo-700 rounded-xl transition-all group shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <Linkedin size={22} className="text-indigo-600" />
                  <span className="text-sm font-bold">LinkedIn Profile</span>
                </div>
                <div className="flex items-center gap-1 text-xs font-medium">
                  <span className="text-indigo-500">Connect</span>
                  <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </a>

              <a 
                href="https://github.com/VladB-evs" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 bg-gray-900 border border-gray-700 text-white rounded-xl transition-all group shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <Github size={22} className="text-white" />
                  <span className="text-sm font-bold">GitHub Portfolio</span>
                </div>
                <div className="flex items-center gap-1 text-xs font-medium">
                  <span className="text-gray-400">Source</span>
                  <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 flex justify-center border-t border-gray-100">
          <p className="text-[11px] text-gray-400 font-medium">
            v1.2.5 • Open Source & Private
          </p>
        </div>
      </div>
    </div>
  );
};

export default InfoModal;
