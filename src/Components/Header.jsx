export default function Header({ stats }) {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-lg shadow-sm">
            PF
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              PlanFlow
            </h1>
            <p className="text-xs text-slate-500">
              ReactJS &amp; Tailwind CSS Görev Yönetim Uygulaması
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-center">
            <p className="text-xs font-medium text-slate-500">Toplam</p>
            <p className="text-lg font-bold text-slate-900">{stats.total}</p>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-2 text-center">
            <p className="text-xs font-medium text-amber-700">Bekleyen</p>
            <p className="text-lg font-bold text-amber-800">{stats.pending}</p>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2 text-center">
            <p className="text-xs font-medium text-emerald-700">Tamamlanan</p>
            <p className="text-lg font-bold text-emerald-800">{stats.completed}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
