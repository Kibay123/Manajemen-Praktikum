import AuthGate from '../components/AuthGate';

export default function BankSoalPage() {
  return (
    <AuthGate>
      <main>
        <h1>Daftar Bank Soal</h1>
        {/* Konten Bank Soal Anda di sini */}
      </main>
    </AuthGate>
  );
}