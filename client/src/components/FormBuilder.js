import React from 'react';

function toBase64(file){
  return new Promise((res, rej) => {
    const reader = new FileReader();
    reader.onload = ()=> res(reader.result);
    reader.onerror = rej;
    reader.readAsDataURL(file);
  });
}

export default function FormBuilder({onSaved}){
  const [title, setTitle] = React.useState('Untitled Form');
  const [headerImage, setHeaderImage] = React.useState('');
  const [questions, setQuestions] = React.useState([]);

  function addQuestion(){
    setQuestions(prev => [...prev, {type:'Categorize', title:'New Question', imageBase64:'', meta:{}}]);
  }

  async function onHeaderImgChange(e){
    const file = e.target.files[0];
    if (!file) return;
    const b = await toBase64(file);
    setHeaderImage(b);
  }

  async function onQImageChange(idx, e){
    const file = e.target.files[0];
    if (!file) return;
    const b = await toBase64(file);
    setQuestions(prev => {
      const copy = [...prev];
      copy[idx].imageBase64 = b;
      return copy;
    });
  }

  function updateQuestion(idx, patch){
    setQuestions(prev=>{
      const copy = [...prev];
      copy[idx] = {...copy[idx], ...patch};
      return copy;
    });
  }

  function removeQuestion(idx){
    setQuestions(prev=> prev.filter((q,i)=> i!==idx));
  }

  async function saveForm(){
    const payload = { title, headerImageBase64: headerImage, questions };
    const res = await fetch(process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api/forms', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (data._id){
      onSaved && onSaved(data._id);
    } else {
      alert('Save failed');
    }
  }

  return (
    <div className="bg-white p-6 rounded shadow">
      <div className="mb-4">
        <label className="block font-medium">Form Title</label>
        <input className="border p-2 w-full" value={title} onChange={e=>setTitle(e.target.value)} />
      </div>

      <div className="mb-4">
        <label className="block font-medium">Header Image (optional)</label>
        <input type="file" accept="image/*" onChange={onHeaderImgChange} />
        {headerImage && <img src={headerImage} alt="header" className="mt-2 max-h-40" />}
      </div>

      <div className="space-y-4">
        {questions.map((q, idx)=> (
          <div key={idx} className="border p-3 rounded">
            <div className="flex justify-between items-center">
              <strong>#{idx+1} — {q.type}</strong>
              <div>
                <select value={q.type} onChange={e=> updateQuestion(idx, {type: e.target.value})} className="mr-2">
                  <option>Categorize</option>
                  <option>Cloze</option>
                  <option>Comprehension</option>
                </select>
                <button className="text-sm text-red-600" onClick={()=>removeQuestion(idx)}>Remove</button>
              </div>
            </div>

            <div className="mt-2">
              <input value={q.title} onChange={e=> updateQuestion(idx, {title: e.target.value})} className="border p-2 w-full" />
            </div>

            <div className="mt-2">
              <label className="block">Image (optional)</label>
              <input type="file" accept="image/*" onChange={(e)=> onQImageChange(idx,e)} />
              {q.imageBase64 && <img src={q.imageBase64} className="mt-2 max-h-36" alt="qimg" />}
            </div>

            <div className="mt-2">
              {/* simple UI for meta depending on type */}
              {q.type==='Categorize' && (
                <div>
                  <label className="block">Categories (comma separated)</label>
                  <input value={(q.meta.categories||'').toString()} onChange={e=> updateQuestion(idx, {meta:{...q.meta, categories: e.target.value}})} className="border p-2 w-full" placeholder="e.g. Fruits, Vegetables" />
                  <small className="text-sm text-gray-500">When users fill the form they'll assign items to these categories.</small>
                </div>
              )}
              {q.type==='Cloze' && (
                <div>
                  <label className="block">Cloze text (use ___ for blanks)</label>
                  <input value={q.meta.text||''} onChange={e=> updateQuestion(idx, {meta:{...q.meta, text: e.target.value}})} className="border p-2 w-full" placeholder="e.g. The capital of France is ___." />
                </div>
              )}
              {q.type==='Comprehension' && (
                <div>
                  <label className="block">Passage</label>
                  <textarea value={q.meta.passage||''} onChange={e=> updateQuestion(idx, {meta:{...q.meta, passage: e.target.value}})} className="border p-2 w-full" rows={4}></textarea>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex space-x-2">
        <button className="px-4 py-2 bg-green-600 text-white rounded" onClick={addQuestion}>Add Question</button>
        <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={saveForm}>Save Form</button>
      </div>
    </div>
  );
}
