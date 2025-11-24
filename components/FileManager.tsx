import React, { useState } from 'react';
import { GlassCard } from './GlassCard';
import { StoredFile, FileType } from '../types';
import { Upload, FileText, Image as ImageIcon, MoreVertical, Search, Bot, Download, Trash2 } from 'lucide-react';
import { analyzeFileMetadata, suggestTags } from '../services/geminiService';

interface FileManagerProps {
  files: StoredFile[];
  setFiles: React.Dispatch<React.SetStateAction<StoredFile[]>>;
}

export const FileManager: React.FC<FileManagerProps> = ({ files, setFiles }) => {
  const [dragActive, setDragActive] = useState(false);
  const [analyzing, setAnalyzing] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = async (file: File) => {
    const isPdf = file.type === 'application/pdf';
    const isImg = file.type.startsWith('image/');
    
    const newFile: StoredFile = {
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
      type: isPdf ? FileType.PDF : (isImg ? FileType.IMAGE : FileType.UNKNOWN),
      uploadDate: new Date().toLocaleDateString(),
      tags: ['Processing...']
    };

    setFiles(prev => [newFile, ...prev]);
    
    // Simulate AI tagging
    suggestTags(file.name).then(tags => {
      setFiles(prev => prev.map(f => f.id === newFile.id ? { ...f, tags } : f));
    });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const triggerAnalysis = async (file: StoredFile) => {
    setAnalyzing(file.id);
    const summary = await analyzeFileMetadata(file);
    setFiles(prev => prev.map(f => f.id === file.id ? { ...f, summary } : f));
    setAnalyzing(null);
  };

  const deleteFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  const filteredFiles = files.filter(f => f.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="space-y-6 h-full flex flex-col">
      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-blue-400 transition-colors" size={20} />
          <input 
            type="text"
            placeholder="Search quantum archives..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-white placeholder-white/20 focus:outline-none focus:bg-white/10 focus:border-blue-400/50 transition-all"
          />
        </div>
        
        <label className="cursor-pointer">
          <input type="file" className="hidden" onChange={handleFileInput} />
          <GlassCard className="px-6 py-3 flex items-center gap-2 bg-blue-500/20 hover:bg-blue-500/30 border-blue-400/30" hoverEffect>
            <Upload size={18} />
            <span className="font-medium">Upload File</span>
          </GlassCard>
        </label>
      </div>

      {/* Drop Zone */}
      <div 
        className={`relative rounded-3xl border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center py-12 ${dragActive ? 'border-blue-400 bg-blue-500/10' : 'border-white/10 hover:border-white/20 hover:bg-white/5'}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="p-4 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 mb-4 shadow-[0_0_30px_rgba(59,130,246,0.4)]">
          <Upload size={32} className="text-white" />
        </div>
        <h3 className="text-lg font-medium text-white/80">Drop files to upload</h3>
        <p className="text-sm text-white/40 mt-1">Supports PDF, PNG, JPEG</p>
      </div>

      {/* File Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-20">
        {filteredFiles.map((file) => (
          <GlassCard key={file.id} className="p-5 flex flex-col gap-4 group" hoverEffect>
            <div className="flex justify-between items-start">
              <div className={`p-3 rounded-xl ${file.type === FileType.PDF ? 'bg-red-500/20 text-red-300' : 'bg-blue-500/20 text-blue-300'}`}>
                {file.type === FileType.PDF ? <FileText size={24} /> : <ImageIcon size={24} />}
              </div>
              <button onClick={() => deleteFile(file.id)} className="text-white/20 hover:text-red-400 transition-colors">
                <Trash2 size={18} />
              </button>
            </div>

            <div>
              <h4 className="font-medium truncate text-lg" title={file.name}>{file.name}</h4>
              <p className="text-white/40 text-xs mt-1">{file.size} • {file.uploadDate}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {file.tags?.map((tag, i) => (
                 <span key={i} className="px-2 py-1 rounded-md bg-white/5 border border-white/5 text-[10px] uppercase tracking-wider text-white/60">
                   {tag}
                 </span>
              ))}
            </div>

            {file.summary && (
              <div className="bg-white/5 p-3 rounded-xl text-xs text-white/70 italic border-l-2 border-purple-400">
                "{file.summary}"
              </div>
            )}

            <div className="mt-auto pt-4 flex gap-2 border-t border-white/5">
              <button 
                onClick={() => triggerAnalysis(file)}
                disabled={analyzing === file.id}
                className="flex-1 py-2 rounded-lg bg-gradient-to-r from-purple-500/20 to-indigo-500/20 hover:from-purple-500/40 hover:to-indigo-500/40 border border-purple-500/30 flex items-center justify-center gap-2 text-xs font-medium transition-all"
              >
                {analyzing === file.id ? <span className="animate-pulse">Thinking...</span> : <><Bot size={14} /> Analyze</>}
              </button>
              <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors">
                <Download size={14} />
              </button>
            </div>
          </GlassCard>
        ))}
        {filteredFiles.length === 0 && (
          <div className="col-span-full py-12 text-center text-white/30">
            No files found in the archive.
          </div>
        )}
      </div>
    </div>
  );
};