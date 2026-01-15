import Link from 'next/link';

export default function Home() {
  return (
    <div className="text-center py-10">
      <h1 className="text-4xl font-bold text-green-700 mb-4">Protégez vos cultures</h1>
      <p className="text-lg text-gray-600 mb-8">Un outil simple pour diagnostiquer les maladies et rester informé des risques.</p>
      
      <div className="grid gap-4 sm:grid-cols-2">
        <Link href="/diagnostic" className="p-6 bg-white border-2 border-green-500 rounded-xl hover:bg-green-50 transition">
          <h2 className="text-xl font-bold mb-2">🔍 Diagnostiquer</h2>
          <p>Analysez les symptômes de vos plantes immédiatement.</p>
        </Link>
        <Link href="/alerts" className="p-6 bg-white border-2 border-orange-500 rounded-xl hover:bg-orange-50 transition">
          <h2 className="text-xl font-bold mb-2">📢 Alertes</h2>
          <p>Consultez les épidémies en cours dans votre région.</p>
        </Link>
      </div>
    </div>
  );
}