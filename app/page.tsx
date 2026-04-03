'use client';
import { useState } from 'react';
const SIZES = ['4 Crew (Outpost)', '12 Crew (Research Base)', '50 Crew (Permanent Settlement)', '200+ Crew (Self-Sustaining Colony)'];
const DURATIONS = ['6-month Mission', '18-month Surface Stay', '3 Years (One-Way)', 'Permanent (Multi-generational)'];
const FUNDING = ['Minimal (Current NASA Budget)', 'Moderate (International Consortium)', 'Large (Government + Private)', 'Full-Scale Settlement Program'];
const TRL = ['Low (TRL 1-3)', 'Medium (TRL 4-6)', 'High (TRL 7-9)'];
const ISRU = ['No ISRU (Full Earth Supply)', 'Water Only (Ice Mining)', 'Water + Oxygen (Perchlorate)', 'Full ISRU (Water, Oxygen, Fuel)'];
const CREW = ['Engineers Heavy', 'Scientists Heavy', 'Balanced (Engineer+Science+Medical)', 'Generalist Mix'];
const ACCENT = '#EC4899';
export default function Home() {
  const [form, setForm] = useState({ colonySize: SIZES[1], missionDuration: DURATIONS[1], fundingLevel: FUNDING[2], technologyReadiness: TRL[1], isruPreference: ISRU[2], crewExpertiseMix: CREW[2], riskTolerance: 'Moderate' });
  const [report, setReport] = useState(''); const [loading, setLoading] = useState(false); const [error, setError] = useState('');
  const handleSubmit = async (e: React.FormEvent) => { e.preventDefault(); setLoading(true); setError(''); setReport(''); try { const res = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) }); const data = await res.json(); if (data.error) { setError(data.error); return; } setReport(data.report); } catch { setError('Failed to generate report.'); } finally { setLoading(false); } };
  return (
    <main className="min-h-screen bg-gray-950 text-gray-100 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-mono mb-3 uppercase tracking-widest" style={{ color: ACCENT }}><span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: ACCENT }} />Cycle 100 — AI × Space & Aerospace</div>
          <h1 className="text-4xl font-bold mb-2">🪐 <span style={{ color: ACCENT }}>Mars Colony</span> Settlement Plan</h1>
          <p className="text-gray-400">Generate comprehensive Mars colony plans with sustainability analysis</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-4">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-4">
              <h2 className="text-sm font-semibold uppercase tracking-wide" style={{ color: ACCENT }}>Colony Parameters</h2>
              {[ { label: 'Colony Size', key: 'colonySize', options: SIZES }, { label: 'Mission Duration', key: 'missionDuration', options: DURATIONS }, { label: 'Funding Level', key: 'fundingLevel', options: FUNDING }, { label: 'Technology Readiness', key: 'technologyReadiness', options: TRL }, { label: 'ISRU Preference', key: 'isruPreference', options: ISRU }, { label: 'Crew Expertise Mix', key: 'crewExpertiseMix', options: CREW } ].map(({ label, key, options }) => (
                <div key={key}><label className="block text-xs text-gray-500 mb-1">{label}</label><select value={form[key as keyof typeof form]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-pink-500">{options.map(o => <option key={o}>{o}</option>)}</select></div>
              ))}
              <div><label className="block text-xs text-gray-500 mb-1">Risk Tolerance</label><select value={form.riskTolerance} onChange={e => setForm(f => ({ ...f, riskTolerance: e.target.value }))} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-pink-500"><option>Conservative</option><option>Moderate</option><option>Aggressive</option></select></div>
            </div>
            <button type="submit" disabled={loading} className="w-full py-3 rounded-xl font-semibold text-white transition-all" style={{ backgroundColor: loading ? '#4B5563' : ACCENT }}>{loading ? '⏳ Planning Settlement...' : '🪐 Generate Settlement Plan'}</button>
            {error && <p className="text-red-400 text-sm text-center">{error}</p>}
          </form>
          <div className="lg:col-span-3">
            {loading && <div className="bg-gray-900 border border-gray-800 rounded-xl p-10 flex flex-col items-center justify-center text-gray-400"><div className="text-4xl mb-3">🪐</div><p>Designing Mars colony...</p></div>}
            {!loading && report && <div className="bg-gray-900 border border-gray-800 rounded-xl p-6"><div className="flex justify-between mb-4"><h3 className="text-sm font-semibold" style={{ color: ACCENT }}>Settlement Plan</h3><button onClick={() => navigator.clipboard.writeText(report)} className="text-xs text-gray-500 hover:text-gray-300">📋 Copy</button></div><div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{report}</div></div>}
            {!loading && !report && <div className="bg-gray-900 border border-dashed border-gray-800 rounded-xl p-10 flex flex-col items-center justify-center text-gray-600"><div className="text-4xl mb-3">🔴</div><p className="text-sm">Configure colony parameters to generate settlement plan</p></div>}
          </div>
        </div>
      </div>
    </main>
  );
}
