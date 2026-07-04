/**
 * Registrasi terpusat elemen Chart.js (cukup diimpor sekali di aplikasi).
 * Menyediakan juga helper untuk membaca warna dari CSS variables tema aktif,
 * sehingga chart mengikuti tema (light/dark/cyberpunk).
 */
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  RadialLinearScale,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

ChartJS.register(
  ArcElement,
  BarElement,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  RadialLinearScale,
  Tooltip,
  Legend,
  Filler
);

/** Baca nilai CSS variable (RGB triplet) tema aktif -> string rgb()/rgba(). */
export function themeColor(variable, alpha = 1) {
  if (typeof window === 'undefined') return `rgba(79,110,247,${alpha})`;
  const raw = getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
  if (!raw) return `rgba(79,110,247,${alpha})`;
  return alpha === 1 ? `rgb(${raw})` : `rgba(${raw.split(' ').join(',')}, ${alpha})`;
}

export const CLASS_COLORS = ['#4f6ef7', '#22c55e', '#f59e0b'];

export { ChartJS };
