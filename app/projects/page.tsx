import Link from 'next/link';

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-24 text-slate-100">
      <div className="mx-auto max-w-4xl space-y-6">
        <h1 className="text-4xl font-semibold">Projects</h1>
        <p className="text-lg text-slate-400">This page complements the main portfolio structure for better SEO routing.</p>
        <Link href="/" className="inline-flex items-center rounded-full bg-sky-500 px-5 py-3 text-sm font-medium text-white">
          Back Home
        </Link>
      </div>
    </main>
  );
}
