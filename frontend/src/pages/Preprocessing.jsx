import { useEffect, useState } from 'react';
import { ModelService } from '../services/ModelService.js';
import { RespondentService } from '../services/RespondentService.js';
import { useToast } from '../core/ToastContext.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import Card from '../components/ui/Card.jsx';
import Loader from '../components/ui/Loader.jsx';
import { FEATURE_FIELDS } from './responden/constants.js';

/**
 * Preprocessing — visualisasi tahapan pra-pemrosesan data:
 * cleaning, encoding, normalisasi, dan split dataset 70:30.
 */
export default function Preprocessing() {
  const { toast } = useToast();
  const steps = ModelService.steps();
  const [split, setSplit] = useState(null);
  const [sample, setSample] = useState([]);
  const [active, setActive] = useState(-1);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    ModelService.datasetSplit().then(setSplit);
    RespondentService.query({ pageSize: 4, page: 1 }).then((r) => setSample(r.items));
  }, []);

  const run = async () => {
    setRunning(true);
    setDone(false);
    setActive(-1);
    for (let i = 0; i < steps.length; i++) {
      setActive(i);
      // eslint-disable-next-line no-await-in-loop
      await new Promise((r) => setTimeout(r, 700));
    }
    setRunning(false);
    setDone(true);
    toast('Preprocessing selesai. Dataset siap untuk training.', { type: 'success' });
  };

  if (!split) {
    return (
      <>
        <PageHeader title="Preprocessing" subtitle="Pra-pemrosesan data sebelum pelatihan model" />
        <Loader />
      </>
    );
  }

  return (
    <>
      <PageHeader
        title="Preprocessing"
        subtitle="Pra-pemrosesan data sebelum pelatihan model Random Forest"
        breadcrumb={[{ label: 'Preprocessing' }]}
        action={
          <button className="btn-brand" onClick={run} disabled={running}>
            {running ? <i className="bi bi-arrow-repeat animate-spin" /> : <i className="bi bi-play-fill" />}
            {running ? 'Memproses…' : 'Jalankan Preprocessing'}
          </button>
        }
      />

      {/* Stepper */}
      <Card title="Tahapan Preprocessing" icon="bi-diagram-2">
        <ol className="relative flex flex-col gap-4 sm:flex-row sm:gap-0">
          {steps.map((s, i) => {
            const state = done || i < active ? 'done' : i === active ? 'active' : 'idle';
            return (
              <li key={s.key} className="relative flex flex-1 flex-col items-center text-center">
                {i < steps.length - 1 && (
                  <span className={`absolute left-1/2 top-6 hidden h-0.5 w-full sm:block ${
                    state === 'done' ? 'bg-brand' : 'bg-border'
                  }`} />
                )}
                <span className={`relative z-10 grid h-12 w-12 place-items-center rounded-2xl transition-all ${
                  state === 'done' ? 'bg-brand text-brand-contrast'
                    : state === 'active' ? 'bg-brand/20 text-brand animate-pulse-glow'
                    : 'bg-elevate text-muted'
                }`}>
                  <i className={`bi ${state === 'done' ? 'bi-check-lg' : s.icon} text-lg`} />
                </span>
                <p className="mt-2 text-sm font-semibold">{s.label}</p>
                <p className="max-w-[140px] text-xs text-muted">{s.desc}</p>
              </li>
            );
          })}
        </ol>
      </Card>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Split dataset */}
        <Card title="Split Dataset" icon="bi-scissors" subtitle={`Rasio ${split.ratio} : ${100 - split.ratio}`}>
          <div className="space-y-4">
            <div className="flex items-end justify-between">
              <div>
                <p className="font-display text-3xl font-bold">{split.total}</p>
                <p className="text-sm text-muted">Total Data</p>
              </div>
              <i className="bi bi-arrow-right text-2xl text-muted" />
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-elevate">
              <div className="flex h-full">
                <div className="bg-success transition-all" style={{ width: `${split.ratio}%` }} />
                <div className="bg-warning transition-all" style={{ width: `${100 - split.ratio}%` }} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-border bg-surface p-3">
                <p className="text-sm text-muted">Training</p>
                <p className="font-display text-xl font-bold text-success">{split.training}</p>
              </div>
              <div className="rounded-xl border border-border bg-surface p-3">
                <p className="text-sm text-muted">Testing</p>
                <p className="font-display text-xl font-bold text-warning">{split.testing}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Encoding preview */}
        <Card title="Contoh Encoding" icon="bi-upc-scan" className="lg:col-span-2"
          subtitle="Fitur kategorik → numerik (Label Encoding)">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase text-muted">
                  <th className="px-2 py-2">Nama</th>
                  <th className="px-2 py-2">Pendidikan</th>
                  <th className="px-2 py-2">→ Encoded</th>
                  <th className="px-2 py-2">Fitur (7 dim)</th>
                  <th className="px-2 py-2">Label</th>
                </tr>
              </thead>
              <tbody>
                {sample.map((r) => (
                  <tr key={r.id} className="border-b border-border/60 last:border-0">
                    <td className="px-2 py-2 font-medium">{r.nama}</td>
                    <td className="px-2 py-2">{r.pendidikan}</td>
                    <td className="px-2 py-2">
                      <span className="badge bg-brand/12 text-brand">
                        {['SMA/SMK', 'D3', 'S1'].indexOf(r.pendidikan)}
                      </span>
                    </td>
                    <td className="px-2 py-2 font-mono text-xs text-muted">
                      [{FEATURE_FIELDS.map((f) => r[f.key]).join(', ')}]
                    </td>
                    <td className="px-2 py-2">
                      <span className="badge bg-success/15 text-success">{r.status_urbanisasi}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </>
  );
}
