import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className={`${inter.className} bg-gray-50 text-gray-900`}>
        <nav className="p-4 bg-green-600 text-white font-bold shadow-md">
          <div className="max-w-4xl mx-auto flex justify-between">
            <a href="/">AgriAlerte 🌍</a>
            <div className="space-x-4 text-sm">
              <a href="/diagnostic">Diagnostic</a>
              <a href="/alerts">Alertes</a>
            </div>
          </div>
        </nav>
        <main className="max-w-4xl mx-auto p-4">{children}</main>
      </body>
    </html>
  );
}