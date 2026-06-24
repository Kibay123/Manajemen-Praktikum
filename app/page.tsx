'use client';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-slate-50 gap-8">
      <h1 className="text-4xl font-bold text-slate-900">ASPRAK SYSTEM</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl px-4">
        <MenuCard title="Nilai Praktikan" link="/nilai" color="bg-blue-600" />
        <MenuCard title="Bank Soal" link="/bank-soal" color="bg-green-600" />
        <MenuCard title="Panel Admin" link="/admin" color="bg-slate-900" />
      </div>
    </main>
  );
}

function MenuCard({ title, link, color }: { title: string; link: string; color: string }) {
  return (
    <Link href={link} className={`${color} text-white p-8 rounded-2xl shadow-lg hover:scale-105 transition-transform text-center font-bold`}>
      {title}
    </Link>
  );
}