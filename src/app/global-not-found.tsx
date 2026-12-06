import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page not found | Astra Destiny',
  description: 'The page you are looking for does not exist or may have been moved.',
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className="light" data-theme="light">
      <body
        className="min-h-screen flex flex-col items-center justify-center antialiased"
        style={{ fontFamily: 'system-ui, -apple-system, sans-serif', background: '#f5f3ef', color: '#1e1e2e' }}
      >
        <div className="text-center px-6 max-w-lg">
          <p className="text-6xl font-light mb-4" style={{ color: '#7c5cfc' }}>
            404
          </p>
          <h1 className="text-2xl font-medium mb-3">Page not found</h1>
          <p className="text-sm mb-8" style={{ color: '#5c5c72' }}>
            The page you are looking for does not exist or may have been moved.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold text-white"
              style={{ background: '#7c5cfc' }}
            >
              ← Back to Home
            </a>
            <a
              href="/vedic/kundli/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium border"
              style={{ borderColor: '#d4d0c8', color: '#3d3d50' }}
            >
              Try Kundli Calculator
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
