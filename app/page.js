'use client';
import { useState } from 'react';

export default function Home() {
  const [form, setForm] = useState({ name: '', phone: '', address: '', issue: '', time: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const leads = JSON.parse(localStorage.getItem('acLeads') || '[]');
    leads.push({ ...form, id: Date.now(), created: new Date().toISOString() });
    localStorage.setItem('acLeads', JSON.stringify(leads));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="bg-white p-8 rounded-xl shadow-lg max-w-md text-center">
          <h2 className="text-2xl font-bold text-green-600 mb-4">Request Received</h2>
          <p className="text-gray-600">A local tech will call you shortly. Check your phone.</p>
          <a href="/dashboard" className="mt-6 inline-block text-blue-600 underline">View as Tech →</a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <header className="bg-blue-700 text-white py-6 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold">AC Repair New Brunswick</h1>
          <p className="mt-1 text-blue-100">Same-day service • Licensed techs • Transparent quotes</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Broken AC? Get Help Fast</h2>
            <ul className="space-y-2 text-gray-700">
              <li>✓ Local techs serving New Brunswick & Middlesex County</li>
              <li>✓ No long waits — request now, get called back</li>
              <li>✓ Fair pricing, no high-pressure sales</li>
            </ul>
          </div>

          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow space-y-4">
            <h3 className="font-semibold text-lg">Request Service</h3>
            <input required placeholder="Your name" className="w-full border p-3 rounded" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
            <input required placeholder="Phone" className="w-full border p-3 rounded" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
            <input required placeholder="Address (New Brunswick area)" className="w-full border p-3 rounded" value={form.address} onChange={e => setForm({...form, address: e.target.value})} />
            <textarea required placeholder="What's wrong with your AC?" className="w-full border p-3 rounded" rows={3} value={form.issue} onChange={e => setForm({...form, issue: e.target.value})} />
            <select className="w-full border p-3 rounded" value={form.time} onChange={e => setForm({...form, time: e.target.value})}>
              <option value="">Preferred time</option>
              <option>ASAP / Emergency</option>
              <option>Today</option>
              <option>Tomorrow</option>
              <option>This week</option>
            </select>
            <button type="submit" className="w-full bg-blue-700 text-white py-3 rounded font-semibold hover:bg-blue-800">
              Get My Quote
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
