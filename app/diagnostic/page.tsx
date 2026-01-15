"use client";
import { useState } from 'react';

export default function DiagnosticPage() {
  const [formData, setFormData] = useState({ culture: 'Maïs', symptom: '' });
  const [result, setResult] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/diagnostic', {
      method: 'POST',
      body: JSON.stringify(formData),
    });
    const data = await res.json();
    setResult(data.diagnosis || { disease: "Inconnu", solution: data.message });
  };

  return (
    <main className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-green-700 mb-6">Diagnostiquer une culture</h1>
      
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-lg shadow-md">
        <div>
          <label className="block font-medium">Type de culture</label>
          <select 
            className="w-full p-2 border rounded"
            onChange={(e) => setFormData({...formData, culture: e.target.value})}
          >
            <option>Maïs</option>
            <option>Cacao</option>
            <option>Riz</option>
          </select>
        </div>
        <div>
          <label className="block font-medium">Symptôme observé</label>
          <input 
            type="text" 
            placeholder="Ex: feuilles jaunes, taches noires..."
            className="w-full p-2 border rounded"
            onChange={(e) => setFormData({...formData, symptom: e.target.value})}
            required
          />
        </div>
        <button className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition">
          Analyser maintenant
        </button>
      </form>

      {result && (
        <div className="mt-8 p-6 border-l-4 border-green-500 bg-green-50">
          <h2 className="text-xl font-bold">{result.disease}</h2>
          <p className="mt-2"><strong>Solution :</strong> {result.solution}</p>
          {result.prevention && <p className="mt-1 text-sm text-gray-600 italic">Prévention : {result.prevention}</p>}
        </div>
      )}
    </main>
  );
}