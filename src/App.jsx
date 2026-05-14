import React from 'react';
import { useFormStore } from './store/useFormStore';
import TemplateSelector from './components/TemplateSelector';
import Editor from './components/Editor';

function App() {
  const { editorStep } = useFormStore();

  return (
    <>
      {editorStep === 'selection' && <TemplateSelector />}
      {editorStep === 'editor' && <Editor />}
    </>
  );
}

export default App;
