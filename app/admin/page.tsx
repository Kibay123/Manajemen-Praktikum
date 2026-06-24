'use client';
import { useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function AdminPage() {
  const [soalData, setSoalData] = useState({ pertanyaan: '', waktu: 30, skor: 10, jenis: 'pilihan_ganda' });

  const tambahSoal = async () => {
    await supabase.from('soal').insert([{
      pertanyaan: soalData.pertanyaan,
      waktu_detik: soalData.waktu,
      skor: soalData.skor,
      jenis: soalData.jenis
    }]);
    alert('Soal ditambahkan!');
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard - Control Center</h1>
      <div className="grid grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl border">
          <h2 className="font-bold mb-4">Input Soal Baru</h2>
          <input className="w-full border p-2 mb-2" placeholder="Pertanyaan" onChange={e => setSoalData({...soalData, pertanyaan: e.target.value})} />
          <input type="number" className="w-full border p-2 mb-2" placeholder="Waktu (detik)" onChange={e => setSoalData({...soalData, waktu: parseInt(e.target.value)})} />
          <input type="number" className="w-full border p-2 mb-2" placeholder="Skor" onChange={e => setSoalData({...soalData, skor: parseInt(e.target.value)})} />
          <button onClick={tambahSoal} className="bg-blue-600 text-white w-full py-2 rounded">Simpan ke Bank Soal</button>
        </div>
      </div>
    </div>
  );
}