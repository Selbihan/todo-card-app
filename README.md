# 📝 Todo Card App

Modern ve şık bir todo (yapılacaklar) uygulaması. ReactJS ve Tailwind CSS kullanılarak geliştirilmiştir.

## ✨ Özellikler

- ➕ **Yeni görev ekleme** - Kolay ve hızlı görev oluşturma
- 📋 **Görev listeleme** - Tüm görevlerinizi görüntüleme
- ✏️ **Görev güncelleme** - Görevleri tamamlandı olarak işaretleme
- 🗑️ **Görev silme** - İstenmeyen görevleri kaldırma
- 🎨 **Modern tasarım** - Gradient arka plan ve glassmorphism efektleri
- 💾 **Local Storage** - Verileriniz tarayıcıda saklanır
- 📱 **Responsive** - Mobil ve masaüstü uyumlu
- 🔍 **Filtreleme** - Tümü, Aktif, Tamamlanan görevleri filtreleme
- 📊 **İstatistikler** - Toplam, aktif ve tamamlanan görev sayıları

## 🛠️ Kullanılan Teknolojiler

- **ReactJS** - Modern JavaScript kütüphanesi
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Hızlı build tool
- **Lucide React** - Modern icon kütüphanesi
- **Local Storage API** - Veri saklama

## 📁 Proje Yapısı

```
todo-card-app/
├── src/
│   ├── components/       # React bileşenleri
│   │   ├── TodoForm.jsx  # Görev ekleme formu
│   │   └── TodoItem.jsx  # Tekil görev öğesi
│   ├── pages/            # Sayfa bileşenleri
│   │   └── TodoPage.jsx  # Ana todo sayfası
│   ├── interfaces/       # TypeScript interfaces (gelecek için)
│   ├── App.jsx           # Ana uygulama
│   └── main.jsx          # Giriş noktası
├── public/               # Statik dosyalar
└── package.json          # Proje bağımlılıkları
```

## 🚀 Kurulum

1. Projeyi klonlayın:
```bash
git clone https://github.com/Selbihan/todo-card-app.git
cd todo-card-app
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

4. Tarayıcınızda açın:
```
http://localhost:5173
```

## 📦 Production Build

Production için build oluşturmak için:

```bash
npm run build
```

Build dosyaları `dist/` klasöründe oluşturulacaktır.

## 🎯 CRUD İşlemleri

- **Create (Oluştur)**: Yeni görev ekle butonu ile
- **Read (Oku)**: Görevler otomatik listelenir
- **Update (Güncelle)**: Checkbox ile görev durumunu değiştir
- **Delete (Sil)**: Çöp kutusu ikonu ile görev sil

## 📸 Ekran Görüntüsü

![Todo App Screenshot](./screenshot.png)

## 🌐 Canlı Demo

[Netlify'da Görüntüle](#) (https://wonderful-choux-f7e55f.netlify.app//)

## 👨‍💻 Geliştirici

**İsminiz**
- GitHub: [@Selbihan](https://github.com/Selbihan)

## 📝 Lisans

Bu proje eğitim amaçlı geliştirilmiştir.

---

