import { useEffect, useMemo, useState } from 'react';
import Header from '../Components/Header.jsx';
import TaskForm from '../Components/TaskForm.jsx';
import TaskList from '../Components/TaskList.jsx';
import EditTaskModal from '../Components/EditTaskModal.jsx';
import {
  createTask,
  loadTasksFromStorage,
  saveTasksToStorage
} from '../Interfaces/taskInterface.js';

export default function HomePage() {
  const [tasks, setTasks] = useState(() => loadTasksFromStorage());
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    saveTasksToStorage(tasks);
  }, [tasks]);

  // 1. EKLE ISLEMI (Create)
  function handleAddTask(formData) {
    const newTask = createTask(formData);
    setTasks((prev) => [newTask, ...prev]);
  }

  // 2. GUNCELLEME ISLEMI (Update - Durum degistirme ve Detay guncelleme)
  function handleToggleComplete(taskId) {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
  }

  function handleSaveEditedTask(updatedTask) {
    setTasks((prev) =>
      prev.map((t) => (t.id === updatedTask.id ? updatedTask : t))
    );
    setEditingTask(null);
  }

  // 3. SILME ISLEMI (Delete)
  function handleDeleteTask(taskId) {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  }

  // 4. LISTELEME VE FILTRELEME ISLEMI (Read)
  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      if (filter === 'pending' && t.completed) return false;
      if (filter === 'completed' && !t.completed) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [tasks, filter, searchQuery]);

  const stats = useMemo(
    () => ({
      total: tasks.length,
      completed: tasks.filter((t) => t.completed).length,
      pending: tasks.filter((t) => !t.completed).length
    }),
    [tasks]
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header stats={stats} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <section className="lg:col-span-4">
            <TaskForm onAddTask={handleAddTask} />
          </section>

          <section className="lg:col-span-8 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
                {[
                  { id: 'all', label: 'Tümü' },
                  { id: 'pending', label: 'Devam Eden' },
                  { id: 'completed', label: 'Tamamlanan' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      filter === tab.id
                        ? 'bg-white text-indigo-700 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Görev veya kategori ara..."
                className="sm:w-64 rounded-xl border border-slate-300 px-3.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <TaskList
              tasks={filteredTasks}
              onToggleComplete={handleToggleComplete}
              onEditTask={(task) => setEditingTask(task)}
              onDeleteTask={handleDeleteTask}
            />
          </section>
        </div>
      </main>

      {editingTask && (
        <EditTaskModal
          task={editingTask}
          onClose={() => setEditingTask(null)}
          onSave={handleSaveEditedTask}
        />
      )}
    </div>
  );
}
