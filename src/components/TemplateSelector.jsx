import React, { useState } from 'react';
import { useFormStore } from '../store/useFormStore';
import { templates } from '../templates/templatesConfig';
import { Sparkles, Palette } from 'lucide-react';

export default function TemplateSelector() {
  const { projectName, setProjectName, setSelectedTemplate } = useFormStore();
  const [localName, setLocalName] = useState(projectName);
  const [error, setError] = useState('');

  const handleSelect = (template) => {
    if (!localName.trim()) {
      setError('Please enter a project name first.');
      return;
    }
    setProjectName(localName);
    setSelectedTemplate(template.id, template.defaultData);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 py-12 px-6">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-500/20 text-blue-400 mb-2 border border-blue-500/30 shadow-[0_0_30px_rgba(59,130,246,0.3)]">
            <Palette className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Select Your Canvas
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Choose a starting template. You'll be able to customize the text, colors, and layout in the next step.
          </p>
        </div>

        {/* Project Name Input */}
        <div className="max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl">
          <label className="block text-sm font-medium text-slate-300 mb-2">Project Name</label>
          <input 
            type="text" 
            value={localName}
            onChange={(e) => {
              setLocalName(e.target.value);
              setError('');
            }}
            placeholder="e.g. My Awesome Website"
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
          />
          {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          {templates.map(tpl => (
            <div 
              key={tpl.id} 
              className="group bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-blue-500/50 hover:shadow-[0_0_40px_rgba(59,130,246,0.15)] transition-all cursor-pointer"
              onClick={() => handleSelect(tpl)}
            >
              <div className="aspect-video bg-slate-800 relative overflow-hidden">
                <img src={tpl.thumbnail} alt={tpl.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2">{tpl.name}</h3>
                <p className="text-slate-400 mb-6">{tpl.description}</p>
                <button className="w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 bg-slate-800 hover:bg-blue-600 text-white transition-colors">
                  <Sparkles className="w-4 h-4" /> Use This Template
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
