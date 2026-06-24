'use client';
import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

const handleLogin = async () => {
  console.log("Mencoba login dengan:", email); // Lihat di console browser
const { error } = await supabase.auth.signInWithPassword({ email, password });
  
  if (error) {
    console.error("Detail Error:", error); // Lihat pesan error spesifik di sini
    alert(error.message);
  } else {
    router.push('/');
  }
};

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50">
      <div className="bg-white p-8 rounded-2xl shadow-sm border w-96">
        <h2 className="text-2xl font-bold mb-6">Login Praktikan</h2>
        <input 
          type="email" 
          placeholder="Email" 
          className="w-full border p-2 mb-4 rounded" 
          onChange={(e) => setEmail(e.target.value)} 
        />
        <input 
          type="password" 
          placeholder="Password" 
          className="w-full border p-2 mb-6 rounded" 
          onChange={(e) => setPassword(e.target.value)} 
        />
        <button 
          onClick={handleLogin} 
          className="w-full bg-blue-600 text-white py-2 rounded font-bold hover:bg-blue-700"
        >
          Masuk
        </button>
      </div>
    </div>
  );
}