import { ConfigurationService } from './ConfigurationService.js';
import { EvaluationService } from './EvaluationService.js';
import { RespondentService } from './RespondentService.js';
import { AuditService } from './AuditService.js';

/**
 * ModelService — orkestrasi preprocessing & training model (simulasi frontend).
 * Saat backend aktif, method di sini diarahkan ke endpoint /train & /preprocess.
 */
export const ModelService = {
  getParams() {
    return ConfigurationService.get().model;
  },

  saveParams(values) {
    return ConfigurationService.save('model', values);
  },

  /** Ringkasan split dataset untuk halaman preprocessing. */
  async datasetSplit() {
    const { total, training, testing } = await RespondentService.stats();
    const ratio = ConfigurationService.get().dataset.split_ratio;
    return { total, training, testing, ratio };
  },

  /** Tahapan preprocessing (untuk visualisasi stepper). */
  steps() {
    return [
      { key: 'load', label: 'Muat Dataset', icon: 'bi-database', desc: 'Membaca data responden mentah.' },
      { key: 'clean', label: 'Data Cleaning', icon: 'bi-eraser', desc: 'Menangani nilai kosong & duplikat.' },
      { key: 'encode', label: 'Encoding', icon: 'bi-upc-scan', desc: 'Mengubah fitur kategorik menjadi numerik.' },
      { key: 'scale', label: 'Normalisasi', icon: 'bi-rulers', desc: 'Menyelaraskan skala fitur.' },
      { key: 'split', label: 'Split Dataset', icon: 'bi-scissors', desc: 'Membagi data training & testing (70:30).' },
    ];
  },

  /**
   * Simulasi proses training bertahap.
   * @param {(progress:number, stage:string)=>void} onProgress
   * @returns {Promise<object>} ringkasan evaluasi
   */
  train(onProgress) {
    const stages = ['Inisialisasi', 'Bootstrap sampling', 'Membangun pohon', 'Agregasi voting', 'Evaluasi'];
    return new Promise((resolve) => {
      let progress = 0;
      const timer = setInterval(async () => {
        progress += Math.random() * 12 + 6;
        const stageIdx = Math.min(stages.length - 1, Math.floor((progress / 100) * stages.length));
        onProgress?.(Math.min(100, Math.round(progress)), stages[stageIdx]);
        if (progress >= 100) {
          clearInterval(timer);
          const summary = await EvaluationService.summary();
          AuditService.log({
            action: 'train_model',
            description: 'Melatih ulang model Random Forest',
            icon: 'bi-diagram-3',
          });
          resolve(summary);
        }
      }, 350);
    });
  },
};

export default ModelService;
