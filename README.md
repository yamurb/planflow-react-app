# PlanFlow — ReactJS Görev Yönetim Uygulaması

**Web Geliştirme; JavaScript** eğitimi kapsamında **ReactJS**, **Vite**, **Tailwind CSS** ve **LocalStorage** kullanılarak geliştirilmiş modern bir görev ve çalışma planlama uygulamasıdır.

---

## Uygulama Özellikleri (CRUD)

- **Ekleme (Create):** Başlık, açıklama, kategori, öncelik düzeyi ve hedef tarih bilgileriyle yeni görev ekleme.
- **Listeleme (Read):** Tüm görevleri durum sekmeleri (*Tümü / Devam Eden / Tamamlanan*) ve anlık arama kutusuyla listeleme.
- **Güncelleme (Update):** Görev tamamlanma durumunu işaretleme ve modal pencere üzerinden görev bilgilerini düzenleme.
- **Silme (Delete):** İstenmeyen veya tamamlanan görevleri listeden kalıcı olarak silme.
- **Veri Kalıcılığı:** Tarayıcı `LocalStorage` desteği sayesinde sayfa yenilense bile veriler korunur.

---

## Proje Dosya Ağaç Yapısı

Yönergeye uygun olarak `Components`, `Pages` ve `Interfaces` mimarisiyle yapılandırılmıştır:

```text
planflow-react-app/
├── src/
│   ├── Components/
│   │   ├── EditTaskModal.jsx   # Görev güncelleme modal bileşeni
│   │   ├── Header.jsx          # Üst bar ve görev istatistik kartları
│   │   ├── TaskForm.jsx        # Yeni görev ekleme formu
│   │   └── TaskList.jsx        # Görev listeleme ve kart aksiyonları
│   ├── Interfaces/
│   │   └── taskInterface.js    # Görev veri modeli ve LocalStorage yardımcıları
│   ├── Pages/
│   │   └── HomePage.jsx        # Ana uygulama sayfası
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── screenshots/
│   └── planflow-ekran-goruntusu.png
├── netlify.toml
├── package.json
└── README.md
```

---

## Kurulum ve Çalıştırma

```bash
git clone https://github.com/yamurb/planflow-react-app.git
cd planflow-react-app
npm install
npm run dev
```

Production derlemesi almak için:

```bash
npm run build
```

---

## Uygulama Ekran Görüntüsü

![PlanFlow Ekran Görüntüsü](./screenshots/planflow-ekran-goruntusu.png)
