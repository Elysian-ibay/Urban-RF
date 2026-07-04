import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Doughnut, Bar } from 'react-chartjs-2';
import '../components/charts/chartSetup.js';
import { themeColor } from '../components/charts/chartSetup.js';
import { DashboardService } from '../services/DashboardService.js';
import { useTheme } from '../core/ThemeContext.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import StatCard from '../components/ui/StatCard.jsx';
import Card from '../components/ui/Card.jsx';
import Badge from '../components/ui/Badge.jsx';
import Loader from '../components/ui/Loader.jsx';
import { pct, num } from '../helpers/format.js';

/**
 * Dashboard — ringkasan sistem (meniru desain referensi):
 * 4 kartu statistik, distribusi urbanisasi (pie), feature importance (bar),
 * data responden terbaru (tabel), dan panel evaluasi + confusion matrix + training info.
 */
export default function Dashboard() {
  const { theme } = useTheme();
  const [data, setData] = useState(null);
  const [dataset, setDataset] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    DashboardService.overview({ dataset }).then((res) => {
      if (active) {
        setData(res);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [dataset]);

  if (loading || !data) {
    return (
      <>
        <PageHeader title="Dashboard" subtitle="Sistem Klasifikasi Motif Urbanisasi Pemuda" />
        <Loader label="Memuat data dashboard…" />
      </>
    );
  }

  const { cards, distribution, featureImportance, latest, evaluation } = data;

  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle="Sistem Klasifikasi Motif Urbanisasi Pemuda"
        action={
          <div className="flex items-center gap-2">
            <i className="bi bi-funnel text-muted" />
            <select
              value={dataset}
              onChange={(e) => setDataset(e.target.value)}
              className="field !w-auto !py-2"
              aria-label="Filter dataset"
            >
              <option value="all">Semua Data</option>
              <option value="training">Data Training</option>
              <option value="testing">Data Testing</option>
            </select>
          </div>
        }
      />

      {/* Kartu statistik */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon="bi-people-fill" tone="brand" value={num(cards.total_responden)} label="Total Responden" />
        <StatCard
          icon="bi-database-fill-check"
          tone="success"
          value={num(cards.data_training)}
          label="Data Training"
          sub={`${cards.training_ratio}%`}
        />
        <StatCard
          icon="bi-clipboard2-pulse-fill"
          tone="warning"
          value={num(cards.data_testing)}
          label="Data Testing"
          sub={`${cards.testing_ratio}%`}
        />
        <StatCard icon="bi-graph-up-arrow" tone="info" value={pct(cards.accuracy)} label="Akurasi Model" />
      </div>

      {/* Distribusi + Feature importance */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card title="Distribusi Status Urbanisasi" icon="bi-pie-chart-fill">
          <div className="flex flex-col items-center gap-6 sm:flex-row">
            <div className="relative h-56 w-56 shrink-0">
              <Doughnut
                key={theme}
                data={{
                  labels: distribution.map((d) => d.label),
                  datasets: [
                    {
                      data: distribution.map((d) => d.count),
                      backgroundColor: distribution.map((d) => d.color),
                      borderWidth: 2,
                      borderColor: themeColor('--c-card'),
                      hoverOffset: 8,
                    },
                  ],
                }}
                options={{
                  cutout: '62%',
                  plugins: { legend: { display: false } },
                  maintainAspectRatio: false,
                }}
              />
            </div>
            <ul className="flex-1 space-y-3 self-center">
              {distribution.map((d) => (
                <li key={d.value} className="flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full" style={{ background: d.color }} />
                  <span className="flex-1 text-sm">
                    {d.label} <span className="text-muted">({d.value})</span>
                  </span>
                  <span className="text-sm font-semibold">
                    {d.count} <span className="text-muted">({d.percentage}%)</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Card>

        <Card title="Feature Importance" icon="bi-bar-chart-fill">
          <div className="h-72">
            <Bar
              key={theme}
              data={{
                labels: featureImportance.map((f) => f.feature),
                datasets: [
                  {
                    data: featureImportance.map((f) => f.importance),
                    backgroundColor: themeColor('--c-brand', 0.85),
                    borderRadius: 6,
                    barThickness: 14,
                  },
                ],
              }}
              options={{
                indexAxis: 'y',
                maintainAspectRatio: false,
                animation: { duration: 900, easing: 'easeOutQuart' },
                plugins: { legend: { display: false } },
                scales: {
                  x: {
                    beginAtZero: true,
                    grid: { color: themeColor('--c-border', 0.5) },
                    ticks: { color: themeColor('--c-muted') },
                  },
                  y: { grid: { display: false }, ticks: { color: themeColor('--c-muted'), font: { size: 11 } } },
                },
              }}
            />
          </div>
        </Card>
      </div>

      {/* Responden terbaru + Evaluasi */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card
          title="Data Responden Terbaru"
          icon="bi-clock-history"
          action={
            <Link to="/responden" className="btn-outline !py-2 text-sm">
              Lihat Semua
            </Link>
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted">
                  <th className="pb-2 pr-2 font-semibold">No</th>
                  <th className="pb-2 pr-2 font-semibold">Nama</th>
                  <th className="pb-2 pr-2 font-semibold">Usia</th>
                  <th className="pb-2 pr-2 font-semibold">Pendidikan</th>
                  <th className="pb-2 font-semibold">Status Urbanisasi</th>
                </tr>
              </thead>
              <tbody>
                {latest.map((r, i) => (
                  <tr key={r.id} className="border-b border-border/60 last:border-0 hover:bg-elevate/60">
                    <td className="py-2.5 pr-2 text-muted">{i + 1}</td>
                    <td className="py-2.5 pr-2 font-medium">{r.nama}</td>
                    <td className="py-2.5 pr-2">{r.usia}</td>
                    <td className="py-2.5 pr-2">{r.pendidikan}</td>
                    <td className="py-2.5">
                      <Badge urbanClass={r.status_urbanisasi} dot>
                        {r.status_label} ({r.status_urbanisasi})
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card
          title="Evaluasi Model"
          subtitle="Test Terakhir"
          icon="bi-clipboard2-data-fill"
          action={
            <Link to="/evaluasi" className="btn-outline !py-2 text-sm">
              Lihat Detail
            </Link>
          }
        >
          {/* Metrik */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { l: 'Accuracy', v: evaluation.accuracy, c: 'text-brand' },
              { l: 'Precision', v: evaluation.precision, c: 'text-success' },
              { l: 'Recall', v: evaluation.recall, c: 'text-warning' },
              { l: 'F1-Score', v: evaluation.f1_score, c: 'text-info' },
            ].map((m) => (
              <div key={m.l} className="rounded-xl border border-border bg-surface p-3 text-center">
                <p className="text-xs text-muted">{m.l}</p>
                <p className={`font-display text-xl font-bold ${m.c}`}>{pct(m.v)}</p>
              </div>
            ))}
          </div>

          {/* Confusion matrix + training info */}
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-sm font-semibold">Confusion Matrix</p>
              <ConfusionMatrix cm={evaluation.confusion_matrix} />
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold">Training Information</p>
              <dl className="space-y-1.5 text-sm">
                {[
                  ['Algoritma', evaluation.training_info.algoritma],
                  ['Jumlah Tree', evaluation.training_info.n_estimators],
                  ['Max Depth', evaluation.training_info.max_depth],
                  ['Split Data', evaluation.training_info.split_ratio],
                  ['Waktu Training', evaluation.training_info.training_time],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-2 border-b border-border/50 pb-1.5 last:border-0">
                    <dt className="text-muted">{k}</dt>
                    <dd className="font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Card>
      </div>
    </>
  );
}

/** Tabel confusion matrix 3x3 dengan intensitas warna pada diagonal. */
function ConfusionMatrix({ cm }) {
  const max = Math.max(...cm.matrix.flat());
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-center text-sm">
        <thead>
          <tr className="text-xs text-muted">
            <th className="p-1.5 font-semibold">Aktual \ Prediksi</th>
            {cm.matrix.map((_, i) => (
              <th key={i} className="p-1.5 font-semibold">{i}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {cm.matrix.map((row, i) => (
            <tr key={i}>
              <td className="p-1.5 text-xs font-semibold text-muted">{i}</td>
              {row.map((val, j) => (
                <td key={j} className="p-1">
                  <span
                    className={`grid h-9 w-full place-items-center rounded-lg font-semibold ${
                      i === j ? 'text-brand-contrast' : 'text-content'
                    }`}
                    style={{
                      background:
                        i === j
                          ? `rgb(var(--c-brand) / ${0.35 + (val / max) * 0.65})`
                          : `rgb(var(--c-danger) / ${val ? 0.15 + (val / max) * 0.25 : 0.04})`,
                    }}
                  >
                    {val}
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
