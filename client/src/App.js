import React from 'react';
import FormBuilder from './components/FormBuilder';
import FormPreview from './components/FormPreview';

export default function App(){
  const [view, setView] = React.useState('builder');
  const [lastFormId, setLastFormId] = React.useState(null);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <header className="max-w-4xl mx-auto mb-6">
        <h1 className="text-3xl font-bold">Custom Form Builder</h1>
        <div className="mt-2 space-x-2">
          <button className={"px-3 py-1 rounded "+(view==='builder'?'bg-blue-600 text-white':'bg-white')} onClick={()=>setView('builder')}>Builder</button>
          <button className={"px-3 py-1 rounded "+(view==='preview'?'bg-blue-600 text-white':'bg-white')} onClick={()=>setView('preview')}>Preview / Fill</button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto">
        {view==='builder' && <FormBuilder onSaved={(id)=>{ setLastFormId(id); alert('Form saved. ID: '+id); }} />}
        {view==='preview' && <FormPreview formId={lastFormId} />}
      </main>
    </div>
  );
}
