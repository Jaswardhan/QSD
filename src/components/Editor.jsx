import React, { useState } from 'react';
import { useFormStore } from '../store/useFormStore';
import ModernSaaS from '../templates/ModernSaaS';
import CreativePortfolio from '../templates/CreativePortfolio';
import { generateHtmlForTemplate } from '../templates/exportTemplate';
import { Code, ArrowLeft, Download, CheckCircle2 } from 'lucide-react';

export default function Editor() {
  const { projectName, selectedTemplateId, templateData, updateTemplateField, resetApp } = useFormStore();
  const [showExport, setShowExport] = useState(false);
  const [copied, setCopied] = useState(false);

  // Render the correct template component
  const renderTemplate = () => {
    switch(selectedTemplateId) {
      case 'modern-saas': return <ModernSaaS data={templateData} />;
      case 'creative-portfolio': return <CreativePortfolio data={templateData} />;
      default: return <div className="p-10">Template not found</div>;
    }
  };

  const handleExport = () => {
    setShowExport(true);
  };

  const htmlCode = generateHtmlForTemplate(selectedTemplateId, templateData);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(htmlCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex h-screen bg-slate-900 overflow-hidden">
      
      {/* Sidebar Editor */}
      <div className="w-96 bg-slate-950 border-r border-slate-800 flex flex-col h-full z-10 shrink-0">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={resetApp} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 transition">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h2 className="font-bold text-white truncate max-w-[200px]">{projectName}</h2>
          </div>
          <button 
            onClick={handleExport}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-bold transition shadow-[0_0_15px_rgba(37,99,235,0.4)]"
          >
            <Code className="w-4 h-4" /> Export
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider mb-4">Edit Content</h3>
          
          {Object.entries(templateData).map(([key, value]) => (
            <div key={key} className="space-y-1">
              <label className="text-xs font-medium text-slate-400 capitalize">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </label>
              {key.toLowerCase().includes('color') ? (
                <div className="flex gap-3 items-center">
                  <input 
                    type="color" 
                    value={value}
                    onChange={(e) => updateTemplateField(key, e.target.value)}
                    className="w-10 h-10 rounded cursor-pointer bg-slate-900 border-0 p-0"
                  />
                  <input 
                    type="text" 
                    value={value}
                    onChange={(e) => updateTemplateField(key, e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-800 rounded-md px-3 py-2 text-white text-sm font-mono"
                  />
                </div>
              ) : value.length > 50 ? (
                <textarea 
                  value={value}
                  onChange={(e) => updateTemplateField(key, e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-md px-3 py-2 text-white text-sm min-h-[100px] focus:border-blue-500 focus:outline-none"
                />
              ) : (
                <input 
                  type="text" 
                  value={value}
                  onChange={(e) => updateTemplateField(key, e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-md px-3 py-2 text-white text-sm focus:border-blue-500 focus:outline-none"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Live Preview Area */}
      <div className="flex-1 h-full overflow-y-auto bg-slate-800 relative">
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-slate-900/80 backdrop-blur text-slate-300 text-xs px-4 py-2 rounded-full font-medium border border-slate-700/50 z-10 shadow-xl">
          Live Preview
        </div>
        <div className="origin-top w-full min-h-full bg-white transition-all duration-300">
          {renderTemplate()}
        </div>
      </div>

      {/* Export Modal */}
      {showExport && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Code className="text-blue-500" /> Export HTML
              </h3>
              <button onClick={() => setShowExport(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>
            
            <div className="p-6 flex-1 overflow-hidden flex flex-col">
              <p className="text-slate-400 mb-4 text-sm">
                This is your generated, production-ready HTML code using Tailwind CSS. Save this as an <code className="bg-slate-800 px-1 py-0.5 rounded text-blue-300">index.html</code> file.
              </p>
              <textarea 
                readOnly
                value={htmlCode}
                className="flex-1 w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm font-mono text-slate-300 focus:outline-none resize-none custom-scrollbar"
              />
            </div>

            <div className="p-6 border-t border-slate-800 bg-slate-900/50 flex justify-between items-center rounded-b-2xl">
              <button onClick={() => setShowExport(false)} className="px-6 py-2 rounded-lg text-slate-300 hover:text-white font-medium">
                Close
              </button>
              <button 
                onClick={copyToClipboard}
                className={`px-6 py-2 rounded-lg font-bold flex items-center gap-2 transition ${copied ? 'bg-emerald-500 hover:bg-emerald-400 text-white' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.3)]'}`}
              >
                {copied ? <><CheckCircle2 className="w-5 h-5" /> Copied!</> : <><Download className="w-5 h-5" /> Copy Code</>}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
