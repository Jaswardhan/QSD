import { create } from 'zustand';

export const useFormStore = create((set) => ({
  // App State
  editorStep: 'selection', // 'selection' | 'editor' | 'export'
  
  // Project Info
  projectName: '',
  
  // Template State
  selectedTemplateId: null,
  templateData: {}, // Holds the editable fields for the chosen template

  // Actions
  setEditorStep: (step) => set({ editorStep: step }),
  setProjectName: (name) => set({ projectName: name }),
  setSelectedTemplate: (templateId, defaultData) => set({ 
    selectedTemplateId: templateId, 
    templateData: defaultData,
    editorStep: 'editor'
  }),
  
  // Update a specific field in the template data
  updateTemplateField: (key, value) => set((state) => ({
    templateData: {
      ...state.templateData,
      [key]: value
    }
  })),

  // Reset everything
  resetApp: () => set({
    editorStep: 'selection',
    projectName: '',
    selectedTemplateId: null,
    templateData: {}
  })
}));
