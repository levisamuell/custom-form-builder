import React from 'react';

export default function FormPreview({formId: initialFormId}){
  const [formId, setFormId] = React.useState(initialFormId || '');
  const [form, setForm] = React.useState(null);
  const [answers, setAnswers] = React.useState({});

  React.useEffect(()=> {
    if (initialFormId) loadForm(initialFormId);
  }, [initialFormId]);

  async function loadForm(id){
    if (!id) return;
    const res = await fetch((process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000') + '/api/forms/'+id);
    const data = await res.json();
    setForm(data);
    // init answers
    const initial = {};
    (data.questions||[]).forEach((q, idx)=> initial[idx] = '');
    setAnswers(initial);
  }

  async function submit(){
    if (!form) return;
    const payload = { answers: Object.keys(answers).map(k=> ({ questionId: form.questions[k]._id || null, response: answers[k] })) };
    const res = await fetch((process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000') + '/api/forms/'+form._id+'/responses', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (data.ok) alert('Submitted!');
    else alert('Submit failed');
  }

  return (
    <div className="bg-white p-6 rounded shadow">
      <div className="mb-4">
        <label className="block">Enter form ID to load (or load from saved)</label>
        <div className="flex space-x-2">
          <input className="border p-2" value={formId} onChange={e=>setFormId(e.target.value)} placeholder="Paste form ID here" />
          <button className="px-3 py-1 bg-blue-600 text-white rounded" onClick={()=> loadForm(formId)}>Load</button>
        </div>
      </div>

      {form && (
        <div>
          <h2 className="text-2xl font-bold">{form.title}</h2>
          {form.headerImageBase64 && <img src={form.headerImageBase64} alt="header" className="mt-2 max-h-48" />}
          <div className="mt-4 space-y-4">
            {form.questions.map((q, idx)=> (
              <div key={idx} className="border p-3 rounded">
                <div className="flex items-center justify-between">
                  <strong>{q.type}: {q.title}</strong>
                  {q.imageBase64 && <img src={q.imageBase64} alt="qimg" className="h-20" />}
                </div>
                <div className="mt-2">
                  {q.type==='Categorize' && (
                    <div>
                      <label>Assign items / short answer</label>
                      <input className="border p-2 w-full" value={answers[idx]||''} onChange={e=> setAnswers(prev=> ({...prev, [idx]: e.target.value}))} placeholder={'Categories: '+(q.meta.categories||'')} />
                    </div>
                  )}
                  {q.type==='Cloze' && (
                    <div>
                      <label>Cloze response</label>
                      <div className="p-2 bg-gray-100">{q.meta.text}</div>
                      <input className="border p-2 w-full mt-2" value={answers[idx]||''} onChange={e=> setAnswers(prev=> ({...prev, [idx]: e.target.value}))} />
                    </div>
                  )}
                  {q.type==='Comprehension' && (
                    <div>
                      <label>Passage</label>
                      <div className="p-2 bg-gray-100">{q.meta.passage}</div>
                      <textarea rows={3} className="border p-2 w-full mt-2" value={answers[idx]||''} onChange={e=> setAnswers(prev=> ({...prev, [idx]: e.target.value}))} />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4">
            <button className="px-4 py-2 bg-green-600 text-white rounded" onClick={submit}>Submit Responses</button>
          </div>
        </div>
      )}
    </div>
  );
}
