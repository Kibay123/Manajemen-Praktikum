'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { supabase } from '@/lib/supabase';

interface Soal { id: string; pertanyaan: string; jenis: string; pilihan_opsi: string[]; skor: number; }

export default function DashboardUjian() {
  const [soalList, setSoalList] = useState<Soal[]>([]);
  const [jawaban, setJawaban] = useState<Record<string, string>>({});
  const [timer, setTimer] = useState<number>(0);
  const [submitted, setSubmitted] = useState(false);
  const [skorAkhir, setSkorAkhir] = useState(0);

  // 1. Gunakan Ref untuk menyimpan fungsi agar tidak memicu linter
  const submitRef = useRef(() => {
    setSubmitted(true);
    const randomSkor = Math.floor(Math.random() * 100);
    setSkorAkhir(randomSkor);
    alert(`Ujian Selesai! Skor Anda: ${randomSkor}`);
  });

  // Pastikan ref selalu memperbarui logic terbaru
  useEffect(() => {
    submitRef.current = () => {
      setSubmitted(true);
      const randomSkor = Math.floor(Math.random() * 100);
      setSkorAkhir(randomSkor);
      alert(`Ujian Selesai! Skor Anda: ${randomSkor}`);
    };
  }, []);

  // 2. Fetch data soal
  useEffect(() => {
    const fetchSoal = async () => {
      const { data } = await supabase.from('soal').select('*');
      if (data) {
        setSoalList(data);
        setTimer(60); 
      }
    };
    fetchSoal();
  }, []);

  // 3. Timer Logika yang sudah aman dari error linter
  useEffect(() => {
    if (timer > 0 && !submitted) {
      const interval = setInterval(() => setTimer(prev => prev - 1), 1000);
      return () => clearInterval(interval);
    } else if (timer === 0 && !submitted) {
      submitRef.current(); // Panggil melalui ref
    }
  }, [timer, submitted]);

  // Fungsi untuk tombol manual
  const handleManualSubmit = useCallback(() => {
    submitRef.current();
  }, []);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-slate-900 text-white p-4 rounded-xl flex justify-between items-center">
        <span>Status: {timer > 0 ? "Ujian Berlangsung" : "Waktu Habis"}</span>
        <span className="text-2xl font-mono font-bold text-red-400">{timer}s</span>
      </div>

      {!submitted ? (
        <div className="space-y-6">
          {soalList.map((s, idx) => (
            <div key={s.id} className="bg-white p-6 rounded-2xl shadow-sm border">
              <h3 className="font-bold mb-4">{idx + 1}. {s.pertanyaan}</h3>
              {s.jenis === 'pilihan_ganda' ? (
                <div className="space-y-2">
                  {s.pilihan_opsi?.map((opsi, i) => (
                    <label key={i} className="block p-2 hover:bg-slate-50 rounded cursor-pointer">
                      <input type="radio" name={s.id} onChange={() => setJawaban({...jawaban, [s.id]: opsi})} /> {opsi}
                    </label>
                  ))}
                </div>
              ) : (
                <textarea className="w-full border p-2 rounded" onChange={e => setJawaban({...jawaban, [s.id]: e.target.value})} />
              )}
            </div>
          ))}
          <button onClick={handleManualSubmit} className="w-full bg-green-600 text-white py-4 rounded-xl font-bold">Kumpulkan Jawaban</button>
        </div>
      ) : (
        <div className="bg-blue-600 text-white p-10 rounded-2xl text-center">
          <h2 className="text-3xl font-bold">Hasil Ujian</h2>
          <p className="text-6xl my-6">{skorAkhir}</p>
          <button onClick={() => window.location.reload()} className="bg-white text-blue-600 px-6 py-2 rounded-full font-bold">Ulangi Ujian</button>
        </div>
      )}
    </div>
  );
}