import { useEffect, useState } from 'react';
import { ModelService } from '../services/ModelService.js';
import { EvaluationService } from '../services/EvaluationService.js';
import { useToast } from '../core/ToastContext.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import Card from '../components/ui/Card.jsx';
import { pct } from '../helpers/format.js';

/**
 * RandomForest — konfigurasi & visualisasi proses training model.
 * Parameter (n_estimators, max_depth, bootstrap, criterion) + animasi pohon + progress.
 */
export default function RandomForest() {
  const { toast } = useToast();
  const [params, setParams] = useState(ModelService.getParams());
  const [features, setFeatures] = useState([]);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState('');
  const [training, setTraining] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    EvaluationService.featureImportance().then(setFeatures);
  }, []);

  const set = (k, v) => setParams((p) => ({ ...p, [k]: v }));

  const start = async () => {
    setTraining(true);
    setProgress(0);
    setResult(null);
    ModelService.saveParams(params);
    const summary = await ModelService.train((p, s) => {
      setProgress(p);
      setStage(s);
    });
    setResult(summary);
    setTraining(false);
    toast(`Training selesai — akurasi ${pct(summary.accuracy)}.`, { type: 'success', title: 'Model terlatih' });
  };

  // Jumlah pohon yang divisualisasikan (dibatasi agar ringan)
  const treeCount = Math.min(48, params.n_estimators);
  const litTrees = Math.round((progress / 100) * treeCount);

  return (
    <>
      <PageHeader
        title="Random Forest"
        subtitle="Konfigurasi & pelatihan model klasifikasi"
        breadcrumb={[{ label: 'Random Forest' }]}
        action={
          <button className="btn-brand" onClick={start} disabled={training}>
            {training ? <i className="bi bi-arrow-repeat animate-spin" /> : <i className="bi bi-diagram-3" />}
            {training ? 'Melatih…' : 'Latih Model'}
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Parameter */}
        <Card title="Hyperparameter" icon="bi-sliders2" className="lg:col-span-1">
          <div className="space-y-4">
            <RangeField label="Jumlah Tree (n_estimators)" value={params.n_estimators} min={10} max={300} step={10}
              onChange={(v) => set('n_estimators', v)} />
            <RangeField label="Max Depth" value={params.max_depth} min={2} max={30} step={1}
              onChange={(v) => set('max_depth', v)} />
            <RangeField label="Min Samples Split" value={params.min_samples_split} min={2} max={10} step={1}
              onChange={(v) => set('min_samples_split', v)} />
            <div>
              <label className="label">Criterion</label>
              <select className="field" value={params.criterion} onChange={(e) => set('criterion', e.target.value)}>
                <option value="gini">Gini</option>
                <option value="entropy">Entropy</option>
                <option value="log_loss">Log Loss</option>
              </select>
            </div>
            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-border bg-surface px-3 py-2.5">
              <span className="text-sm font-medium">Bootstrap</span>
              <input type="checkbox" className="h-5 w-5 accent-brand" checked={params.bootstrap}
                onChange={(e) => set('bootstrap', e.target.checked)} />
            </label>
          </div>
        </Card>

        {/* Visualisasi training */}
        <Card title="Proses Training" icon="bi-cpu" className="lg:col-span-2">
          {/* Progress */}
          <div className="mb-4">
            <div className="mb-1.5 flex justify-between text-sm">
              <span className="font-medium">{training ? stage : result ? 'Selesai' : 'Menunggu'}</span>
              <span className="text-muted">{progress}%</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-elevate">
              <div className="h-full rounded-full bg-gradient-to-r from-brand to-info transition-all duration-300"
                style={{ width: `${progress}%` }} />
            </div>
          </div>

          {/* Forest animation */}
          <div className="grid grid-cols-8 gap-2 sm:grid-cols-12">
            {Array.from({ length: treeCount }).map((_, i) => (
              <div key={i} className="flex flex-col items-center" title={`Tree #${i + 1}`}>
                <i className={`bi bi-tree-fill text-lg transition-all duration-300 ${
                  i < litTrees ? 'text-success scale-110' : 'text-border'
                }`} />
              </div>
            ))}
          </div>
          <p className="mt-2 text-center text-xs text-muted">
            {litTrees} / {treeCount} pohon dibangun {params.n_estimators > treeCount && `(dari ${params.n_estimators})`}
          </p>

          {/* Hasil */}
          {result && (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ['Accuracy', result.accuracy, 'text-brand'],
                ['Precision', result.precision, 'text-success'],
                ['Recall', result.recall, 'text-warning'],
                ['F1-Score', result.f1_score, 'text-info'],
              ].map(([l, v, c]) => (
                <div key={l} className="rounded-xl border border-border bg-surface p-3 text-center animate-fade-in">
                  <p className="text-xs text-muted">{l}</p>
                  <p className={`font-display text-lg font-bold ${c}`}>{pct(v)}</p>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Feature selection / importance */}
      <Card title="Feature Selection" icon="bi-check2-square" className="mt-4"
        subtitle="Fitur yang digunakan model beserta tingkat kepentingannya">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.key} className="flex items-center gap-3 rounded-xl border border-border bg-surface p-3">
              <input type="checkbox" defaultChecked className="h-4 w-4 accent-brand" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{f.feature}</p>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-elevate">
                  <div className="h-full rounded-full bg-brand" style={{ width: `${f.importance * 300}%` }} />
                </div>
              </div>
              <span className="text-sm font-semibold text-brand">{f.importance.toFixed(3)}</span>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}

function RangeField({ label, value, min, max, step, onChange }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <label className="text-sm font-medium">{label}</label>
        <span className="badge bg-brand/12 text-brand">{value}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-brand" />
    </div>
  );
}
