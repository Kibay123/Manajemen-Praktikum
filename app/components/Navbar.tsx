import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white border-b p-4 flex justify-between items-center px-10">
      <h1 className="font-bold text-xl">AsprakSystem</h1>
      <div className="flex gap-6">
        <Link href="/">Home</Link>
        <Link href="/nilai">Nilai</Link>
        <Link href="/bank-soal">Bank Soal</Link>
        <Link href="/admin" className="text-red-600 font-bold">Admin</Link>
      </div>
    </nav>
  );
}