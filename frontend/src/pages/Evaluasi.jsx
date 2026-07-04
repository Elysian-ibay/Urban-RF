import { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import '../components/charts/chartSetup.js';
import { themeColor } from '../components/charts/chartSetup.js';
import { EvaluationService } from '../services/EvaluationService.js';
import { useTheme } from '../core/ThemeContext.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import Card from '../components/ui/Card.jsx';
import StatCard from '../components/ui/StatCard.jsx';
import Loader from '../components/ui/Loader.jsx';
import { pct } from '../helpers/format.js';

/**
 * Evaluasi — metrik lengkap performa model: Accuracy/Precision/Recall/F1,
 * kurva ROC, confusion matrix, dan classification report.
 */
export default function Evaluasi() {
  const { theme } = useTheme();
  const [ev, setEv] = useState(null);

  useEffect(() => {
    EvaluationService.get().then(setEv);
  }, []);

  if (!ev) {
    return (
      <>
        <PageHeader title="Evaluasi Model" subtitle="Metrik performa model Random Forest" />
        <Loader />
      </>
    );
  }

  const cm = ev.confusion_matrix;
  const maxCell = Math.max(...cm.matrix.flat());

  return (
    <>
      <PageHeader
        title="Evaluasi Model"
        subtitle="Metrik performa model Random Forest pada data testing"
        breadcrumb={[{ label: 'Evaluasi Model' }]}
      />

      {/* Metrik utama */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard icon="bi-bullseye" tone="brand" value={pct(ev.accuracy)} label="Accuracy" />
        <StatCard icon="bi-crosshair" tone="success" value={pct(ev.precision)} label="Precision" />
        <StatCard icon="bi-arrow-repeat" tone="warning" value={pct(ev.recall)} label="Recall" />
        <StatCard icon="bi-star-half" tone="info" value={pct(ev.f1_score)} label="F1-Score" />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* ROC */}
        <Card title="Kurva ROC" icon="bi-graph-up" subtitle={`AUC = ${ev.roc_auc}`}>
          <div className="h-72">
            <Line
              key={theme}
              data={{
                labels: ev.roc_curve.map((p) => p.fpr),
                datasets: [
                  {
                    label: 'ROC',
                    data: ev.roc_curve.map((p) => ({ x: p.fpr, y: p.tpr })),
                    borderColor: themeColor('--c-brand'),
                    backgroundColor: themeColor('--c-brand', 0.15),
                    fill: true,
                    tension: 0.3,
                    pointRadius: 3,
                  },
                  {
                    label: 'Random',
                    data: [{ x: 0, y: 0 }, { x: 1, y: 1 }],
                    borderColor: themeColor('--c-muted', 0.6),
                    borderDash: [6, 6],
                    pointRadius: 0,
                    fill: false,
                  },
                ],
              }}
              options={{
                maintainAspectRatio: false,
                parsing: false,
                plugins: { legend: { labels: { color: themeColor('--c-muted') } } },
                scales: {
                  x: {
                    type: 'linear', min: 0, max: 1, title: { display: true, text: 'False Positive Rate', color: themeColor('--c-muted') },
                    grid: { color: themeColor('--c-border', 0.5) }, ticks: { color: themeColor('--c-muted') },
                  },
                  y: {
                    min: 0, max: 1, title: { display: true, text: 'True Positive Rate', color: themeColor('--c-muted') },
                    grid: { color: themeColor('--c-border', 0.5) }, ticks: { color: themeColor('--c-muted') },
                  },
                },
              }}
            />
          </div>
        </Card>

        {/* Confusion Matrix */}
        <Card title="Confusion Matrix" icon="bi-grid-3x3" subtitle="Aktual (baris) vs Prediksi (kolom)">
          <div className="overflow-x-auto">
            <table className="mx-auto border-collapse text-center text-sm">
              <thead>
                <tr>
                  <th className="p-2" />
                  {cm.labels.map((_, i) => (
                    <th key={i} className="p-2 text-xs font-semibold text-muted">Pred {i}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cm.matrix.map((row, i) => (
                  <tr key={i}>
                    <th className="p-2 text-right text-xs font-semibold text-muted">Aktual {i}</th>
                    {row.map((val, j) => (
                      <td key={j} className="p-1.5">
                        <span className={`grid h-14 w-14 place-items-center rounded-xl font-bold ${i === j ? 'text-brand-contrast' : 'text-content'}`}
                          style={{
                            background: i === j
                              ? `rgb(var(--c-brand) / ${0.35 + (val / maxCell) * 0.65})`
                              : `rgb(var(--c-danger) / ${val ? 0.12 + (val / maxCell) * 0.3 : 0.04})`,
                          }}>
                          {val}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 flex flex-wrap justify-center gap-2 text-xs text-muted">
            {cm.labels.map((l, i) => <span key={i}><b className="text-content">{i}</b> = {l.replace(/ \(\d\)/, '')}</span>)}
          </div>
        </Card>
      </div>

      {/* Classification report */}
      <Card title="Classification Report" icon="bi-table" className="mt-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs uppercase text-muted">
                <th className="px-3 py-2">Kelas</th>
                <th className="px-3 py-2 text-center">Precision</th>
                <th className="px-3 py-2 text-center">Recall</th>
                <th className="px-3 py-2 text-center">F1-Score</th>
                <th className="px-3 py-2 text-center">Support</th>
              </tr>
            </thead>
            <tbody>
              {ev.classification_report.map((r) => (
                <tr key={r.label} className="border-b border-border/60 last:border-0">
                  <td className="px-3 py-2.5 font-medium">{r.label}</td>
                  <td className="px-3 py-2.5 text-center">{r.precision.toFixed(3)}</td>
                  <td className="px-3 py-2.5 text-center">{r.recall.toFixed(3)}</td>
                  <td className="px-3 py-2.5 text-center">{r.f1.toFixed(3)}</td>
                  <td className="px-3 py-2.5 text-center">{r.support}</td>
                </tr>
              ))}
              <tr className="bg-surface font-semibold">
                <td className="px-3 py-2.5">Accuracy (keseluruhan)</td>
                <td className="px-3 py-2.5 text-center" colSpan={3}>{pct(ev.accuracy)}</td>
                <td className="px-3 py-2.5 text-center">
                  {ev.classification_report.reduce((s, r) => s + r.support, 0)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
