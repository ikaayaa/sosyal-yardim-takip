# Sosyal Yardım Takip Uygulaması

Sosyal yardım başvurusu ve takip sürecini yönetmek için geliştirilmiş kapsamlı bir web uygulaması. Sistem, sosyal yardım başvuruları, benefisiyer yönetimi, rol ve yetki yönetimi gibi kritik işlemleri merkezi bir platformda yönetmeyi sağlar.

## 📋 İçerik

- [Proje Açıklaması](#proje-açıklaması)
- [Teknoloji Yığını](#teknoloji-yığını)
- [Kurulum](#kurulum)
- [Backend Konfigürasyonu](#backend-konfigürasyonu)
- [Frontend Konfigürasyonu](#frontend-konfigürasyonu)
- [Proje Yapısı](#proje-yapısı)
- [Temel Özellikler](#temel-özellikler)
- [API Endpoint'leri](#api-endpoints)
- [Kullanım](#kullanım)

---

## Proje Açıklaması

Bu uygulama sosyal yardım sistemi için bütünleşik bir çözüm sağlar:

- **Benefisiyer Yönetimi**: Sosyal yardım alıcılarının bilgilerinin kaydı ve yönetimi
- **Başvuru Takibi**: Başvuruların durumunu takip etme ve işlem yönetimi
- **Rol ve Yetki Sistemi**: Farklı kullanıcı rollerine göre erişim kontrol mekanizması
- **Raporlama ve İstatistik**: İstatistiksel veriler ve raporlar oluşturma
- **Dosya Yönetimi**: Başvuru belgelerinin sınıflandırılması ve yönetimi

---

## Teknoloji Yığını

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js (v4.18.3)
- **Database**: MongoDB + Mongoose (v8.2.1)
- **Authentication**: bcrypt (v5.1.1)
- **Middleware**: 
  - CORS (v2.8.5)
  - Morgan (v1.10.0) - HTTP Request Logger
  - dotenv (v16.4.5) - Environment Variables
- **Validation**: Validator (v13.12.0)

### Frontend
- **Framework**: React (v18.2.0)
- **Build Tool**: Vite (v5.1.4)
- **State Management**: Redux Toolkit (v2.2.1)
- **Styling**: Tailwind CSS (v3.4.1)
- **UI Library**: Ant Design (v5.15.1)
- **HTTP Client**: Axios (v1.6.7)
- **Routing**: React Router DOM (v6.22.3)
- **Additional**:
  - Charts: @ant-design/charts (v2.1.1)
  - Date Handling: date-fns (v3.6.0)
  - Excel Export: xlsx (v0.18.5)
  - Icons: react-icons (v5.0.1)

---

## Kurulum

### Ön Gereksinimler

- Node.js (v14 veya üzeri)
- npm veya yarn
- MongoDB sunucusu (yerel veya bulut tabanlı)

### Depo Klonlama

```bash
git clone <repository-url>
cd sosyal-yardim-takip-main
```

---

## Backend Konfigürasyonu

### 1. Backend Klasörüne Gidin

```bash
cd backend
```

### 2. Bağımlılıkları Yükleyin

```bash
npm install
```

### 3. Ortam Değişkenlerini Ayarlayın

Proje kök dizininde `.env` dosyası oluşturun:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/sosyal-yardim
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key
```

**Ortam Değişkenleri Açıklaması:**
- `PORT`: Backend sunucusunun çalışacağı port (varsayılan: 3000)
- `MONGO_URI`: MongoDB bağlantı stringi
- `NODE_ENV`: Çalışma ortamı (development/production)
- `JWT_SECRET`: JSON Web Token imzalama anahtarı

### 4. Backend Sunucusunu Başlatın

**Geliştirme Modu (İzleme Özelliğiyle):**
```bash
npm start
```

**Nodemon ile:**
```bash
npm run nodemon
```

Backend `http://localhost:3000` adresinde çalışacaktır.

### Backend Proje Yapısı

```
backend/
├── index.js                          # Ana uygulama dosyası
├── package.json                      # Bağımlılıklar
├── .env                             # Ortam değişkenleri
├── models/                          # Mongoose Şemaları
│   ├── User.js                      # Kullanıcı modeli
│   ├── Role.js                      # Rol modeli
│   ├── Stakeholder.js               # Benefisiyer/İçerden kişi modeli
│   ├── ApplicationFile.js           # Başvuru dosyası modeli
│   ├── FormRecord.js                # Form kaydı modeli
│   ├── FormRecordMaster.js          # Ana form modeli
│   ├── SavedForm.js                 # Kaydedilen form modeli
│   ├── DefinedDonation.js           # Tanımlanmış yardım modeli
│   ├── FileClass.js                 # Dosya sınıflandırması modeli
│   └── Mernis.js                    # Mernis API modeli
└── routes/                          # API Routları
    ├── auth.js                      # Kimlik doğrulama routları
    ├── users.js                     # Kullanıcı yönetim routları
    ├── roles.js                     # Rol yönetim routları
    ├── stakeholders.js              # Benefisiyer routları
    ├── application-files.js         # Başvuru dosyası routları
    ├── form-records.js              # Form kaydı routları
    ├── form-record-masters.js       # Ana form routları
    ├── saved-forms.js               # Kaydedilen form routları
    ├── defined-donations.js         # Yardım tanım routları
    └── file-classes.js              # Dosya sınıf routları
```

### Veritabanı Modelleri

#### User Model
- **name**: Adı
- **surname**: Soyadı
- **username**: Kullanıcı adı
- **roleId**: Kullanıcının rolü
- **email**: E-posta adresi
- **password**: Şifrelenmiş şifre
- **timestamps**: Oluşturma ve güncelleme tarihleri

#### Stakeholder Model (Benefisiyer)
Sosyal yardım başvurusunda bulunan veya alan kişilerin bilgilerini içerir.

#### ApplicationFile Model
Başvuru sürecinde kullanılan raporlar ve dosyaları temsil eder.

#### Role Model
Sistem içinde farklı kullanıcı rollerini tanımlar ve yetkilendirme kontrolü sağlar.

---

## Frontend Konfigürasyonu

### 1. Frontend Klasörüne Gidin

```bash
cd frontend
```

### 2. Bağımlılıkları Yükleyin

```bash
npm install
```

### 3. Ortam Değişkenlerini Ayarlayın

`.env` dosyası oluşturun (isteğe bağlı):

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_APP_NAME=Sosyal Yardım Takip Sistemi
```

### 4. Geliştirme Sunucusunu Başlatın

```bash
npm run dev
```

Frontend `http://localhost:5173` adresinde çalışacaktır.

### 5. Üretim Yapısını Oluşturun

```bash
npm run build
```

Üretim dosyaları `dist/` klasöründe oluşturulacaktır.

### 6. Linting ve Kalite Kontrol

```bash
npm run lint
```

### Frontend Proje Yapısı

```
frontend/
├── src/
│   ├── App.jsx                      # Ana uygulama bileşeni
│   ├── main.jsx                     # Giriş noktası
│   ├── index.css                    # Global stiller
│   ├── assets/                      # Statik kaynaklar
│   │   ├── illustrations/           # İllüstrasyonlar
│   │   ├── logos/                   # Logo dosyaları
│   │   └── statistics/              # İstatistik görselleri
│   ├── components/                  # Yeniden kullanılabilir bileşenler
│   │   ├── footer/                  # Footer bileşeni
│   │   └── mobileSideBarMenu/       # Mobil menü bileşeni
│   ├── containers/                  # Sayfa konteynerleri
│   │   ├── index.jsx                # Konteyner indeksi
│   │   ├── mainLayout/              # Ana düzen
│   │   ├── dashboardLayout/         # Dashboard düzeni
│   │   └── routerManager/           # Rota yöneticisi
│   ├── hooks/                       # Custom React Hooks
│   │   ├── useToggle/               # Toggle durumu hook'u
│   │   └── useWindowResize/         # Pencere boyutlandırma hook'u
│   ├── layout/
│   │   └── MasterLayout.jsx         # Ana düzen bileşeni
│   ├── pages/                       # Sayfa bileşenleri
│   │   ├── auth/                    # Kimlik doğrulama sayfaları
│   │   │   ├── Login.jsx            # Giriş sayfası
│   │   │   └── Register.jsx         # Kayıt sayfası
│   │   ├── stakeholder-page/        # Benefisiyer yönetim sayfası
│   │   ├── stakeholder-info-page/   # Benefisiyer detay sayfası
│   │   ├── general-definition-page/ # Genel tanımlar sayfası
│   │   ├── statistic-page/          # İstatistik sayfası
│   │   ├── user-setting-page/       # Kullanıcı ayarları
│   │   ├── roleSettingsPage/        # Rol ayarları
│   │   └── errors/                  # Hata sayfaları
│   ├── redux/                       # Redux state management
│   │   ├── store.js                 # Redux store konfigürasyonu
│   │   ├── index.js                 # Redux indeksi
│   │   ├── defined-donations/       # Yardım state
│   │   ├── file-classes/            # Dosya sınıf state
│   │   ├── form-record-masters/     # Ana form state
│   │   ├── form-records/            # Form kaydı state
│   │   ├── roles/                   # Rol state
│   │   ├── saved-forms/             # Kaydedilen form state
│   │   ├── stakeholders/            # Benefisiyer state
│   │   └── users/                   # Kullanıcı state
│   └── utils/                       # Yardımcı fonksiyonlar
│       └── routes/                  # Rota tanımları
├── index.html                       # HTML giriş noktası
├── vite.config.js                   # Vite konfigürasyonu
├── tailwind.config.js               # Tailwind CSS konfigürasyonu
├── postcss.config.js                # PostCSS konfigürasyonu
└── package.json                     # Bağımlılıklar ve komutlar
```

### Key Frontend Features

#### Redux State Management
Uygulama, Redux Toolkit kullanarak aşağıdaki state'ler yönetir:
- **Users**: Kullanıcı bilgileri ve yönetimi
- **Roles**: Rol tanımları ve yetkilendirme
- **Stakeholders**: Benefisiyer verileri
- **Form Records**: Form başvuruları ve kayıtları
- **Saved Forms**: Kaydedilen formlar
- **File Classes**: Dosya sınıflandırması
- **Defined Donations**: Tanımlanmış yardım türleri

#### Rota Yapısı
- **Genel Sayfalar**: Login, Register, Hata Sayfaları
- **Dashboard**: Kimlik doğrulandıktan sonra dashboard
- **Yönetim**: Kullanıcı, Rol, Benefisiyer yönetimi
- **İstatistikler**: Sistem içindeki verilerin analizi

---

## API Endpoints

### Authentication (Kimlik Doğrulama)
```
POST   /api/auth/login              # Giriş
POST   /api/auth/register           # Kayıt
POST   /api/auth/logout             # Çıkış
```

### Users (Kullanıcı Yönetimi)
```
GET    /api/users                   # Tüm kullanıcıları listele
GET    /api/users/:id               # Kullanıcı detayını getir
POST   /api/users                   # Yeni kullanıcı oluştur
PUT    /api/users/:id               # Kullanıcıyı güncelle
DELETE /api/users/:id               # Kullanıcıyı sil
```

### Roles (Rol Yönetimi)
```
GET    /api/roles                   # Tüm rolleri listele
GET    /api/roles/:id               # Rol detayını getir
POST   /api/roles                   # Yeni rol oluştur
PUT    /api/roles/:id               # Rolü güncelle
DELETE /api/roles/:id               # Rolü sil
```

### Stakeholders (Benefisiyer Yönetimi)
```
GET    /api/stakeholders            # Tüm benefisiyeleri listele
GET    /api/stakeholders/:id        # Benefisiyer detayını getir
POST   /api/stakeholders            # Yeni benefisiyer ekle
PUT    /api/stakeholders/:id        # Benefisiyer güncellemesi
DELETE /api/stakeholders/:id        # Benefisiyer silme
```

### Form Records (Form Kayıtları)
```
GET    /api/form-records            # Tüm form kayıtlarını listele
GET    /api/form-records/:id        # Form kaydı detayını getir
POST   /api/form-records            # Yeni form kaydı oluştur
PUT    /api/form-records/:id        # Form kaydını güncelle
DELETE /api/form-records/:id        # Form kaydını sil
```

### Form Record Masters (Ana Form)
```
GET    /api/form-record-masters     # Tüm ana formları listele
POST   /api/form-record-masters     # Yeni ana form oluştur
PUT    /api/form-record-masters/:id # Ana formu güncelle
DELETE /api/form-record-masters/:id # Ana formu sil
```

### Saved Forms (Kaydedilen Formlar)
```
GET    /api/saved-forms             # Tüm kaydedilen formları listele
POST   /api/saved-forms             # Formu kaydet
DELETE /api/saved-forms/:id         # Kaydedilen formu sil
```

### Application Files (Başvuru Dosyaları)
```
GET    /api/application-files       # Tüm dosyaları listele
POST   /api/application-files       # Dosya yükle
DELETE /api/application-files/:id   # Dosyayı sil
```

### File Classes (Dosya Sınıflandırması)
```
GET    /api/file-classes            # Tüm sınıfları listele
POST   /api/file-classes            # Yeni sınıf oluştur
PUT    /api/file-classes/:id        # Sınıfı güncelle
DELETE /api/file-classes/:id        # Sınıfı sil
```

### Defined Donations (Tanımlanmış Yardımlar)
```
GET    /api/defined-donations       # Tüm yardım türlerini listele
POST   /api/defined-donations       # Yeni yardım türü ekle
PUT    /api/defined-donations/:id   # Yardım türünü güncelle
DELETE /api/defined-donations/:id   # Yardım türünü sil
```

---

## Temel Özellikler

### 1. Kullanıcı Yönetimi
- Kullanıcı kayıt ve giriş
- Rol tabanlı erişim kontrol (RBAC)
- Profil güncellemesi
- Şifre güvenliği (bcrypt şifreleme)

### 2. Benefisiyer Yönetimi
- Benefisiyer bilgilerinin kaydı
- Başvuru tarihi ve durum takibi
- Demografik bilgilerin yönetimi
- Belge yönetimi

### 3. Form Yönetimi
- Dinamik form oluşturma
- Form şablonları
- Formları kaydetme ve tamamlama
- Form validasyonu

### 4. Raporlama ve İstatistik
- Başvuru istatistikleri
- Benefisiyer istatistikleri
- Grafik ve diyagram gösterimleri
- Veri dışa aktarma (Excel)

### 5. Dosya Yönetimi
- Başvuru dosyalarının sınıflandırılması
- Dosya tipi tanımlaması
- Belge saklama ve erişim

### 6. Rol ve Yetki Sistemi
- Özel rol oluşturma
- Granüler yetki yönetimi
- Erişim kontrolü

---

## Kullanım

### Uygulamaya Erişim

1. **Frontend'e erişin**: `http://localhost:5173`
2. **Giriş yapın**: Kayıtlı kullanıcı bilgilerinizle giriş yapın
3. **Dashboard**: Giriş sonrası dashboard'a yönlendirileceksiniz

### Temel İş Akışı

1. **Benefisiyer Eklemek**
   - Stakeholder sayfasına gidin
   - "Benefisiyer Ekle" butonuna tıklayın
   - Gerekli bilgileri doldurun
   - Kaydet butonuna tıklayın

2. **Başvuru Oluşturmak**
   - Benefisiyer seçin
   - Form oluştur sayfasına gidin
   - Form alanlarını doldurun
   - Gönder veya kaydet seçeneğini kullanın

3. **Raporları Görüntülemek**
   - İstatistik sayfasına gidin
   - Grafikleri ve raporları görüntüleyin
   - Verileri Excel'e dışa aktar

4. **Kullanıcı ve Rol Yönetimi**
   - Ayarlar bölümüne gidin
   - Kullanıcı veya Rol sekmesini seçin
   - Gerekli işlemleri gerçekleştirin

---

## Geliştirme Notları

### Kodlama Standartları
- Backend: Node.js best practices
- Frontend: React best practices, ESLint yapılandırması
- Linting: `npm run lint` komutuyla kalite kontrol yapılır

### Hata Ayıklama
- Browser Console: Frontend hataları
- Terminal Output: Backend hataları
- Morgan Logging: HTTP request logları

### Katkı Yapma
1. Yeni bir dal (branch) oluşturun
2. Değişikliklerinizi yapın
3. Kodu test edin
4. Pull request gönderin

---

## Lisans

ISC License

## Yazar

İbrahim Kaya

---

## İletişim ve Destek

Sorularınız veya sorunlarınız için lütfen GitHub issues kısmını kullanın.

---

**Son Güncelleme**: 7 Mayıs 2026
