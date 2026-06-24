// lib/examEngine.ts
import { supabase } from './supabase';

export interface ExamResult {
  isCorrect: boolean;
  score: number;
  message: string;
}

export class ExamEngine {
  /**
   * Melakukan validasi jawaban dengan normalisasi ketat.
   * Menggunakan teknik trim, lower-case, dan sanitasi karakter khusus.
   */
  static async validateAnswer(
    soalId: number, 
    userAnswer: string
  ): Promise<ExamResult> {
    try {
      const { data, error } = await supabase
        .from('soal_item')
        .select('kunci_jawaban, skor')
        .eq('id', soalId)
        .single();

      if (error || !data) throw new Error("Soal tidak ditemukan");

      // Logika Toleransi: Normalisasi string
      const normalizedUser = userAnswer.trim().toLowerCase().replace(/\s+/g, ' ');
      const normalizedKey = data.kunci_jawaban.trim().toLowerCase().replace(/\s+/g, ' ');

      const isCorrect = normalizedUser === normalizedKey;

      return {
        isCorrect,
        score: isCorrect ? data.skor : 0,
        message: isCorrect ? "Jawaban Tepat" : "Jawaban Kurang Tepat"
      };
    } catch (error) {
      console.error("Critical Engine Error:", error);
      return { isCorrect: false, score: 0, message: "Sistem Error" };
    }
  }

  /**
   * Kalkulasi Nilai Akhir dengan pembobotan statis (Enterprise Rule)
   */
  static calculateFinalGrade(data: {
    aktivitas: number;
    preTest: number;
    lapSem: number;
    lapRes: number;
    uap: number;
  }): number {
    const weights = {
      aktivitas: 0.20,
      preTest: 0.15,
      lapSem: 0.15,
      lapRes: 0.25,
      uap: 0.25
    };

    return (
      (data.aktivitas * weights.aktivitas) +
      (data.preTest * weights.preTest) +
      (data.lapSem * weights.lapSem) +
      (data.lapRes * weights.lapRes) +
      (data.uap * weights.uap)
    );
  }
}