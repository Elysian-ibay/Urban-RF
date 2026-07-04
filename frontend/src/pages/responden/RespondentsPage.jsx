import { useEffect, useMemo, useState } from 'react';
import { RespondentService } from '../../services/RespondentService.js';
import { useToast } from '../../core/ToastContext.jsx';
import { useDebounce } from '../../utils/debounce.js';
import { exportToExcel, exportToPDF } from '../../helpers/export.js';
import PageHeader from '../../components/ui/PageHeader.jsx';
import Card from '../../components/ui/Card.jsx';
import Badge from '../../components/ui/Badge.jsx';
import DataTable from '../../components/ui/DataTable.jsx';
import Pagination from '../../components/ui/Pagination.jsx';
import RespondentFormModal from './RespondentFormModal.jsx';
import RespondentDetailModal from './RespondentDetailModal.jsx';
import ImportModal from './ImportModal.jsx';
import { PENDIDIKAN, STATUS_OPTIONS, EXPORT_COLUMNS } from './constants.js';

/**
 * RespondentsPage — manajemen Data Responden:
 * pencarian, filter, sorting, paginasi, CRUD (modal), export Excel/PDF, import.
 */
export default function RespondentsPage() {
  const { toast, confirm, alert } = useToast();

  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ pendidikan: 'all', status_urbanisasi: 'all', dataset: 'all' });
  const [sort, setSort] = useState({ by: 'id', dir: 'asc' });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [result, setResult] = useState({ items: [], total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [detail, setDetail] = useState(null);
  const [importOpen, setImportOpen] = useState(false);

  const debouncedSearch = useDebounce(search, 350);

  useEffect(() => setPage(1), [debouncedSearch, filters, pageSize]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    RespondentService.query({
      search: debouncedSearch,
      filters: { ...filters, status_urbanisasi: filters.status_urbanisasi },
      sortBy: sort.by,
      sortDir: sort.dir,
      page,
      pageSize,
    }).then((res) => {
      if (active) {
        setResult(res);
        setLoading(false);
      }
    });
    return () => { active = false; };
  }, [debouncedSearch, filters, sort, page, pageSize, reloadKey]);

  const reload = () => setReloadKey((k) => k + 1);

  const onSort = (key) =>
    setSort((s) => ({ by: key, dir: s.by === key && s.dir === 'asc' ? 'desc' : 'asc' }));

  const handleSubmit = async (payload, isEdit) => {
    if (isEdit) {
      await RespondentService.update(editing.id, payload);
      toast('Data responden diperbarui.', { type: 'success' });
    } else {
      await RespondentService.create(payload);
      toast('Responden baru ditambahkan.', { type: 'success' });
    }
    reload();
  };

  const handleDelete = async (row) => {
    const ok = await confirm(`Hapus responden "${row.nama}"?`, { title: 'Hapus Data', confirmText: 'Hapus' });
    if (!ok) return;
    await RespondentService.remove(row.id);
    toast('Responden dihapus.', { type: 'success' });
    reload();
  };

  const handleImport = async (rows) => {
    await RespondentService.bulkCreate(rows);
    toast(`${rows.length} responden diimpor.`, { type: 'success' });
    reload();
  };

  const doExport = async (type) => {
    const { items } = await RespondentService.query({
      search: debouncedSearch,
      filters,
      sortBy: sort.by,
      sortDir: sort.dir,
    });
    if (!items.length) return alert('Tidak ada data untuk diekspor.', { type: 'warning' });
    if (type === 'excel') exportToExcel(items, EXPORT_COLUMNS, 'data-responden');
    else exportToPDF(items, EXPORT_COLUMNS, 'data-responden', 'Data Responden UrbanRF');
    toast(`Data diekspor ke ${type === 'excel' ? 'Excel' : 'PDF'}.`, { type: 'success' });
  };

  const columns = useMemo(
    () => [
      { key: 'id', label: 'ID', sortable: true, className: 'text-muted', align: 'left' },
      {
        key: 'nama', label: 'Nama', sortable: true,
        render: (r) => (
          <div className="flex items-center gap-2.5">
            {r.foto ? (
              <img src={r.foto} alt={r.nama} className="h-8 w-8 rounded-full object-cover" />
            ) : (
              <span className="grid h-8 w-8 place-items-center rounded-full bg-brand/10 text-xs font-bold text-brand">
                {r.nama?.[0]}
              </span>
            )}
            <div>
              <p className="font-medium leading-tight">{r.nama}</p>
              <p className="text-xs text-muted">{r.jenis_kelamin} • {r.daerah_asal}</p>
            </div>
          </div>
        ),
      },
      { key: 'usia', label: 'Usia', sortable: true, align: 'center' },
      { key: 'pendidikan', label: 'Pendidikan', sortable: true },
      { key: 'pendapatan', label: 'Pendapatan' },
      {
        key: 'status_urbanisasi', label: 'Status', sortable: true,
        render: (r) => <Badge urbanClass={r.status_urbanisasi} dot>{r.status_label}</Badge>,
      },
      {
        key: 'dataset', label: 'Dataset',
        render: (r) => (
          <span className={`badge ${r.dataset === 'training' ? 'bg-success/15 text-success' : 'bg-warning/18 text-warning'}`}>
            {r.dataset}
          </span>
        ),
      },
      {
        key: 'actions', label: 'Aksi', align: 'right',
        render: (r) => (
          <div className="flex justify-end gap-1">
            <button className="btn-ghost h-8 w-8 !p-0 text-info" title="Detail" onClick={() => setDetail(r)}>
              <i className="bi bi-eye" />
            </button>
            <button className="btn-ghost h-8 w-8 !p-0 text-brand" title="Edit" onClick={() => { setEditing(r); setFormOpen(true); }}>
              <i className="bi bi-pencil" />
            </button>
            <button className="btn-ghost h-8 w-8 !p-0 text-danger" title="Hapus" onClick={() => handleDelete(r)}>
              <i className="bi bi-trash" />
            </button>
          </div>
        ),
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  return (
    <>
      <PageHeader
        title="Data Responden"
        subtitle="Kelola data responden penelitian urbanisasi"
        breadcrumb={[{ label: 'Data Responden' }]}
        action={
          <button className="btn-brand" onClick={() => { setEditing(null); setFormOpen(true); }}>
            <i className="bi bi-plus-lg" /> Tambah
          </button>
        }
      />

      <Card>
        {/* Toolbar */}
        <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-xs">
            <i className="bi bi-search pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
            <input
              className="field pl-10"
              placeholder="Cari nama, daerah, status…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select className="field !w-auto !py-2" value={filters.pendidikan}
              onChange={(e) => setFilters((f) => ({ ...f, pendidikan: e.target.value }))}>
              <option value="all">Semua Pendidikan</option>
              {PENDIDIKAN.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
            <select className="field !w-auto !py-2" value={filters.status_urbanisasi}
              onChange={(e) => setFilters((f) => ({ ...f, status_urbanisasi: e.target.value }))}>
              <option value="all">Semua Status</option>
              {STATUS_OPTIONS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
            <select className="field !w-auto !py-2" value={filters.dataset}
              onChange={(e) => setFilters((f) => ({ ...f, dataset: e.target.value }))}>
              <option value="all">Semua Dataset</option>
              <option value="training">Training</option>
              <option value="testing">Testing</option>
            </select>

            <div className="mx-1 h-6 w-px bg-border" />

            <button className="btn-outline !py-2" onClick={() => setImportOpen(true)} title="Import Excel/CSV">
              <i className="bi bi-upload" /> <span className="hidden sm:inline">Import</span>
            </button>
            <button className="btn-outline !py-2" onClick={() => doExport('excel')} title="Export Excel">
              <i className="bi bi-file-earmark-excel text-success" /> <span className="hidden sm:inline">Excel</span>
            </button>
            <button className="btn-outline !py-2" onClick={() => doExport('pdf')} title="Export PDF">
              <i className="bi bi-file-earmark-pdf text-danger" /> <span className="hidden sm:inline">PDF</span>
            </button>
          </div>
        </div>

        <DataTable
          columns={columns}
          rows={result.items}
          loading={loading}
          sort={sort}
          onSort={onSort}
          empty={{
            icon: 'bi-people',
            title: 'Belum ada data responden',
            description: 'Tambah responden baru atau impor dari berkas Excel.',
          }}
        />

        <Pagination
          page={page}
          pageSize={pageSize}
          total={result.total}
          totalPages={result.totalPages}
          onPageChange={setPage}
          onPageSizeChange={setPageSize}
        />
      </Card>

      <RespondentFormModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSubmit}
        initial={editing}
      />
      <RespondentDetailModal
        open={!!detail}
        data={detail}
        onClose={() => setDetail(null)}
        onEdit={(r) => { setDetail(null); setEditing(r); setFormOpen(true); }}
      />
      <ImportModal open={importOpen} onClose={() => setImportOpen(false)} onImport={handleImport} />
    </>
  );
}
