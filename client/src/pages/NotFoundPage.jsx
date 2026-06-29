import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <section className="grid min-h-[60vh] place-items-center">
      <div className="text-center">
        <p className="text-sm uppercase tracking-[0.24em] text-secondary">404 error</p>
        <h1 className="mt-4 text-5xl font-bold text-slate-900">Page not found</h1>
        <p className="mt-4 text-slate-600">The page you are looking for does not exist or has been moved.</p>
        <Link to="/" className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-white hover:bg-[#1565c0]">Go back home</Link>
      </div>
    </section>
  );
}

export default NotFoundPage;
