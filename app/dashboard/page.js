'use client';
import { useEffect, useState } from 'react';

export default function Dashboard() {
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('acLeads') || '[]');
    setLeads(data.reverse());
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Incoming AC Repair Leads</h1>
        {leads.length === 0 ? (
          <p className="text-gray-500">No leads yet. Share the homepage.</p>
        ) : (
          <div className="space-y-4">
            {leads.map(lead => (
              <div key={lead.id} className="bg-white p-4 rounded-lg shadow">
                <div className="flex justify-between">
                  <strong>{lead.name}</strong>
                  <span className="text-sm text-gray-500">{new Date(lead.created).toLocaleString()}</span>
                </div>
                <p className="mt-1"><a href={`tel:${lead.phone}`} className="text-blue-600">{lead.phone}</a></p>
                <p className="text-sm text-gray-600">{lead.address}</p>
                <p className="mt-2">{lead.issue}</p>
                <p className="text-sm font-medium mt-1">Preferred: {lead.time || 'Any'}</p>
              </div>
            ))}
          </div>
        )}
        <a href="/" className="mt-6 inline-block text-blue-600">← Back to booking page</a>
      </div>
    </div>
  );
}
