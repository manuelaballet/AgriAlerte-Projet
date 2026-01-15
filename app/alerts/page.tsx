"use client";
import { useEffect, useState } from 'react';

export default function AlertsPage() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetch('/api/alerts').then(res => res.json()).then(setAlerts);
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Alertes Sanitaires & Conseils</h1>
      <div className="space-y-4">
        {alerts.length === 0 && <p className="text-gray-500">Aucune alerte pour le moment.</p>}
        {alerts.map((alert: any) => (
          <div key={alert._id} className="p-4 bg-white border-l-4 border-orange-500 shadow-sm rounded-r">
            <h2 className="font-bold text-lg">{alert.title}</h2>
            <p className="text-gray-700">{alert.description}</p>
            <span className="text-xs text-gray-400">{new Date(alert.date).toLocaleDateString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}