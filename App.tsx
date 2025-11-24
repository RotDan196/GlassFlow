import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { FileManager } from './components/FileManager';
import { Auth } from './components/Auth';
import { AppView, StoredFile, UserProfile, FileType } from './types';

// Initial Mock Data
const INITIAL_FILES: StoredFile[] = [
  { id: '1', name: 'Project_Alpha_Specs.pdf', type: FileType.PDF, size: '2.4 MB', uploadDate: '2023-10-24', tags: ['Important', 'Work'], summary: 'Technical specifications for the alpha prototype including neural link architecture.' },
  { id: '2', name: 'Design_Assets_V2.png', type: FileType.IMAGE, size: '14.2 MB', uploadDate: '2023-10-25', tags: ['Design'] },
  { id: '3', name: 'Financial_Q3.pdf', type: FileType.PDF, size: '1.1 MB', uploadDate: '2023-10-26', tags: ['Finance', 'Confidential'] },
  { id: '4', name: 'meeting_notes.doc', type: FileType.DOC, size: '0.5 MB', uploadDate: '2023-10-27', tags: ['Meeting'] },
];

function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [files, setFiles] = useState<StoredFile[]>(INITIAL_FILES);

  if (!user) {
    return <Auth onLogin={setUser} />;
  }

  const renderContent = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard files={files} />;
      case AppView.FILES:
        return <FileManager files={files} setFiles={setFiles} />;
      case AppView.SETTINGS:
        return (
            <div className="flex items-center justify-center h-full text-white/30 animate-in fade-in duration-700">
                <div className="text-center bg-white/5 p-12 rounded-[3rem] backdrop-blur-md border border-white/10">
                    <h2 className="text-2xl font-light mb-2">System Settings</h2>
                    <p>Configuration module locked in demo mode.</p>
                </div>
            </div>
        );
      default:
        return <Dashboard files={files} />;
    }
  };

  return (
    <div className="flex h-screen bg-[#000000] text-white font-sans overflow-hidden selection:bg-blue-500/30">
      
      {/* Liquid Background Gradients */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
          <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-blue-900/30 blur-[100px] animate-liquid" style={{ animationDelay: '0s' }} />
          <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-purple-900/30 blur-[100px] animate-liquid" style={{ animationDelay: '-5s' }} />
          <div className="absolute top-[40%] left-[40%] w-[40vw] h-[40vw] rounded-full bg-indigo-900/20 blur-[100px] animate-liquid" style={{ animationDelay: '-10s' }} />
      </div>

      {/* Main Layout */}
      <div className="relative z-10 flex w-full h-full max-w-[1920px] mx-auto p-2 md:p-4 gap-4">
        <Sidebar 
          currentView={currentView} 
          setCurrentView={setCurrentView} 
          user={user}
          onLogout={() => setUser(null)}
        />
        
        <main className="flex-1 overflow-hidden h-full rounded-[2.5rem] bg-white/[0.03] border border-white/[0.08] backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative transition-all duration-500">
           {/* Inner Reflection */}
           <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.02] to-transparent pointer-events-none rounded-[2.5rem]" />
           
           {/* Inner content scrollable area */}
           <div className="h-full overflow-y-auto p-6 md:p-8 scroll-smooth">
              {renderContent()}
           </div>
        </main>
      </div>
    </div>
  );
}

export default App;