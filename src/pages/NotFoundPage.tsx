import { Link } from 'react-router-dom';
import { ROUTES } from '@/config/routes';

export function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-950 px-6 text-slate-100">
      <h1 className="text-4xl font-bold tracking-tight">404</h1>
      <p className="text-slate-400">Page not found.</p>
      <Link
        to={ROUTES.HOME}
        className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-slate-100 transition hover:bg-slate-700"
      >
        Back to Home
      </Link>
    </main>
  );
}
