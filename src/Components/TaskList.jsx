const PRIORITY_BADGE = {
  high: { label: 'Yüksek', cls: 'bg-rose-50 text-rose-700 border-rose-200' },
  medium: { label: 'Orta', cls: 'bg-amber-50 text-amber-700 border-amber-200' },
  low: { label: 'Düşük', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' }
};

export default function TaskList({ tasks, onToggleComplete, onEditTask, onDeleteTask }) {
  if (tasks.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-10 text-center">
        <p className="text-sm font-semibold text-slate-700">Gösterilecek görev bulunamadı</p>
        <p className="text-xs text-slate-500 mt-1">
          Sol taraftaki formu kullanarak yeni görev ekleyebilir veya filtreleri temizleyebilirsiniz.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => {
        const badge = PRIORITY_BADGE[task.priority] || PRIORITY_BADGE.medium;
        return (
          <div
            key={task.id}
            className={`bg-white rounded-2xl border p-4 sm:p-5 transition-all ${
              task.completed
                ? 'border-slate-200 bg-slate-50/70'
                : 'border-slate-200 hover:border-indigo-300 shadow-xs'
            }`}
          >
            <div className="flex items-start gap-3.5">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggleComplete(task.id)}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
              />

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                    {task.category}
                  </span>
                  <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full border ${badge.cls}`}>
                    {badge.label}
                  </span>
                  <span className="text-xs text-slate-400 ml-auto">
                    Hedef: {task.dueDate}
                  </span>
                </div>

                <h3
                  className={`text-sm sm:text-base font-semibold ${
                    task.completed ? 'line-through text-slate-400' : 'text-slate-900'
                  }`}
                >
                  {task.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  {task.description}
                </p>

                <div className="flex items-center justify-end gap-2 mt-3 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onEditTask(task)}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 transition-colors cursor-pointer"
                  >
                    Düzenle
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteTask(task.id)}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 transition-colors cursor-pointer"
                  >
                    Sil
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
