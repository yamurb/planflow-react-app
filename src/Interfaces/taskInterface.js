export const STORAGE_KEY = 'planflow_tasks_v1';

export const CATEGORIES = [
  'Yazılım Geliştirme',
  'Tasarım & UI',
  'Araştırma',
  'Toplantı & Sunum',
  'Kişisel'
];

export const PRIORITIES = [
  { value: 'high', label: 'Yüksek Öncelik' },
  { value: 'medium', label: 'Orta Öncelik' },
  { value: 'low', label: 'Düşük Öncelik' }
];

export const INITIAL_TASKS = [
  {
    id: 'task-101',
    title: 'React bileşen mimarisinin oluşturulması',
    description: 'Components, Pages ve Interfaces klasör yapısına uygun modüler bileşenlerin kodlanması.',
    category: 'Yazılım Geliştirme',
    priority: 'high',
    dueDate: '2026-12-14',
    completed: true,
    createdAt: '2026-12-10T10:00:00.000Z'
  },
  {
    id: 'task-102',
    title: 'LocalStorage veri kalıcılığı entegrasyonu',
    description: 'Sayfa yenilendiğinde eklenen, düzenlenen ve silinen görevlerin tarayıcı belleğinde korunması.',
    category: 'Yazılım Geliştirme',
    priority: 'high',
    dueDate: '2026-12-15',
    completed: true,
    createdAt: '2026-12-11T11:30:00.000Z'
  },
  {
    id: 'task-103',
    title: 'Kullanıcı arayüzü (Tailwind CSS) düzenlemeleri',
    description: 'Mobil ve masaüstü ekranlara uyumlu kart tasarımı, filtre sekmeleri ve modal pencere iyileştirmeleri.',
    category: 'Tasarım & UI',
    priority: 'medium',
    dueDate: '2026-12-16',
    completed: false,
    createdAt: '2026-12-12T14:15:00.000Z'
  },
  {
    id: 'task-104',
    title: 'Netlify canlı yayın ve son kontroller',
    description: 'Production build çıktısının alınması ve Netlify üzerinde yayına alınarak test edilmesi.',
    category: 'Toplantı & Sunum',
    priority: 'low',
    dueDate: '2026-12-18',
    completed: false,
    createdAt: '2026-12-13T09:00:00.000Z'
  }
];

export function createTask({ title, description, category, priority, dueDate }) {
  return {
    id: `task-${Date.now()}`,
    title: title.trim(),
    description: description.trim(),
    category: category || CATEGORIES[0],
    priority: priority || 'medium',
    dueDate: dueDate || new Date().toISOString().slice(0, 10),
    completed: false,
    createdAt: new Date().toISOString()
  };
}

export function loadTasksFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_TASKS));
      return INITIAL_TASKS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_TASKS;
  } catch {
    return INITIAL_TASKS;
  }
}

export function saveTasksToStorage(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // LocalStorage kota hatalarini yoksay
  }
}
