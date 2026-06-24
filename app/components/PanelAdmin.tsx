'use client';
import { useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';

// Interface lengkap untuk memastikan type-safety
interface SoalItem {
  pertanyaan: string;
  tipe: 'pilihan_ganda' | 'isian';
  kunci_jawaban: string; // Kunci Jawaban di sini
  waktu_detik: number;
  skor: number;
}

interface SessionData {
  judul: string;
  kode_unik: string;
  soal: SoalItem[];
}

export function AdminCore() {
  const [loading, setLoading] = useState(false);

  const [sessionData, setSessionData] = useState<SessionData>({
    judul: '',
    kode_unik: '',
    soal: []
  });

  const [tempSoal, setTempSoal] = useState<SoalItem>({
    pertanyaan: '',
    tipe: 'pilihan_ganda',
    kunci_jawaban: '',
    waktu_detik: 30,
    skor: 10
  });

  const tambahSoalKeList = () => {
    // Validasi ketat termasuk kunci jawaban
    if (!tempSoal.pertanyaan || !tempSoal.kunci_jawaban) {
      alert("Pertanyaan dan Kunci Jawaban wajib diisi!");
      return;
    }
    setSessionData(prev => ({ ...prev, soal: [...prev.soal, tempSoal] }));
    
    // Reset form soal sementara
    setTempSoal({ 
      pertanyaan: '', 
      tipe: 'pilihan_ganda', 
      kunci_jawaban: '', 
      waktu_detik: 30, 
      skor: 10 
    });
  };

  const handleCreateCompleteSession = useCallback(async () => {
    if (!sessionData.judul || !sessionData.kode_unik || sessionData.soal.length === 0) {
      alert("Lengkapi semua data dan tambahkan minimal satu soal!");
      return;
    }

    setLoading(true);
    try {
      const { data: sesi, error: sesiError } = await supabase
        .from('sesi_soal')
        .insert([{ 
            judul: sessionData.judul, 
            kode_unik: sessionData.kode_unik, 
            is_active: false 
        }])
        .select()
        .single();

      if (sesiError) throw sesiError;

      const soalFormatted = sessionData.soal.map((s: SoalItem) => ({
        pertanyaan: s.pertanyaan,
        tipe: s.tipe,
        kunci_jawaban: s.kunci_jawaban, // Data kunci jawaban disertakan di sini
        waktu_detik: s.waktu_detik,
        skor: s.skor,
        sesi_id: sesi.id
      }));

      const { error: soalError } = await supabase
        .from('soal_item')
        .insert(soalFormatted);

      if (soalError) throw soalError;

      alert("Sukses: Sesi dan seluruh item soal beserta kunci jawabannya telah tersimpan.");
      setSessionData({ judul: '', kode_unik: '', soal: [] });
    } catch (e) {
      console.error(e);
      alert("Operasi gagal: Periksa koneksi.");
    } finally {
      setLoading(false);
    }
  }, [sessionData]);

  return (
    <div className="space-y-6 p-6 bg-slate-50 rounded-xl">
      <div className="grid grid-cols-2 gap-4">
        <input 
          className="border p-2 rounded" 
          placeholder="Judul Sesi" 
          value={sessionData.judul} 
          onChange={(e) => setSessionData({...sessionData, judul: e.target.value})} 
        />
        <input 
          className="border p-2 rounded" 
          placeholder="Kode Unik" 
          value={sessionData.kode_unik} 
          onChange={(e) => setSessionData({...sessionData, kode_unik: e.target.value})} 
        />
      </div>

      <div className="border-t pt-4 space-y-3">
        <h3 className="font-bold">Tambah Soal</h3>
        <textarea 
          className="w-full border p-2 rounded" 
          placeholder="Pertanyaan" 
          value={tempSoal.pertanyaan} 
          onChange={(e) => setTempSoal({...tempSoal, pertanyaan: e.target.value})} 
        />
        <div className="grid grid-cols-4 gap-2">
          <select 
            className="border p-2 rounded" 
            value={tempSoal.tipe} 
            onChange={(e) => setTempSoal({...tempSoal, tipe: e.target.value as 'pilihan_ganda' | 'isian'})}
          >
            <option value="pilihan_ganda">Pilihan Ganda</option>
            <option value="isian">Isian</option>
          </select>
          <input 
            type="number" 
            className="border p-2 rounded" 
            placeholder="Detik" 
            value={tempSoal.waktu_detik} 
            onChange={(e) => setTempSoal({...tempSoal, waktu_detik: Number(e.target.value)})} 
          />
          <input 
            type="number" 
            className="border p-2 rounded" 
            placeholder="Skor" 
            value={tempSoal.skor} 
            onChange={(e) => setTempSoal({...tempSoal, skor: Number(e.target.value)})} 
          />
          {/* Input Kunci Jawaban Tetap di sini */}
          <input 
            className="border p-2 rounded border-blue-500" 
            placeholder="Kunci Jawaban" 
            value={tempSoal.kunci_jawaban} 
            onChange={(e) => setTempSoal({...tempSoal, kunci_jawaban: e.target.value})} 
          />
        </div>
        <button onClick={tambahSoalKeList} className="bg-blue-600 text-white w-full py-2 rounded">Tambahkan ke Daftar</button>
      </div>

      <div className="bg-white p-4 rounded shadow-sm">
        <h3 className="font-bold mb-2">Soal Terdaftar ({sessionData.soal.length})</h3>
        {sessionData.soal.map((s, i) => (
          <div key={i} className="text-sm border-b py-1">
            {i+1}. {s.pertanyaan} | Kunci: <span className="font-bold">{s.kunci_jawaban}</span> ({s.tipe})
          </div>
        ))}
      </div>

      <button 
        onClick={handleCreateCompleteSession} 
        disabled={loading}
        className="w-full bg-green-700 text-white py-3 rounded font-bold disabled:opacity-50"
      >
        {loading ? "Menyimpan..." : "Simpan Sesi & Soal ke Database"}
      </button>
    </div>
  );
}