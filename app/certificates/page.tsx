import Image from 'next/image';
import Link from 'next/link';

const certificates = [
  { title: 'Advanced React', issuer: 'Meta', year: '2024', image: '/images/sertifikat_1.jpg' },
  { title: 'Cyber Security Essentials', issuer: 'Cisco', year: '2023', image: '/images/sertifikat_2.jpg' },
  { title: 'Next.js Performance', issuer: 'Vercel', year: '2024', image: '/images/sertifikat_1.jpg' },
  { title: 'Cloud Infrastructure', issuer: 'AWS', year: '2022', image: '/images/sertifikat_2.jpg' },
];

export default function CertificatesPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-sky-400 transition hover:text-sky-300">
          ← Kembali ke beranda
        </Link>

        <div className="mt-8 space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Certificates</p>
          <h1 className="text-3xl font-semibold text-slate-50 sm:text-4xl">Dokumentasi sertifikat saya</h1>
          <p className="max-w-2xl text-lg text-slate-400">
            Berikut beberapa dokumen sertifikat yang telah saya raih selama perjalanan belajar dan berkembang.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {certificates.map((item) => (
            <div key={item.title} className="glass overflow-hidden">
              <div className="relative h-80 overflow-hidden">
                <Image src={item.image} alt={`${item.title} certificate`} fill className="object-cover" />
              </div>
              <div className="p-6">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-slate-100">{item.title}</h2>
                  <span className="rounded-full border border-sky-400/20 bg-sky-500/10 px-3 py-1 text-xs text-sky-300">{item.year}</span>
                </div>
                <p className="text-slate-400">{item.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
