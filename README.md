# Laporan Proyek Frontend – Todo Service Dashboard

## 1. Ringkasan Proyek

Proyek ini merupakan aplikasi React + TypeScript yang berfungsi sebagai antarmuka Todo Service Dashboard. Aplikasi terintegrasi dengan REST API Laravel (`/api/v1/todos`) yang dikembangkan pada repositori backend terpisah. Fokus utama proyek adalah arsitektur bersih pada sisi frontend: pemisahan API client, service layer, hooks, serta UI reusable berbasis shadcn UI. Validasi form dilakukan menggunakan Joi, dan error handling disiapkan hingga level global melalui `ErrorBoundary` serta sistem toast custom.

## 2. Struktur Direktori

```
project_kuliah_web_2_pertemuan_1/
├─ public/                   # Asset statis Vite
├─ src/
│  ├─ api/                   # Lapisan komunikasi API
│  │  ├─ client.ts           # Konfigurasi axios + interceptor error
│  │  ├─ errors.ts           # Definisi ApiError & konversi AxiosError
│  │  └─ todoApi.ts          # Endpoint CRUD Todo
│  ├─ components/
│  │  └─ ui/                 # Komponen shadcn yang dapat digunakan ulang
│  ├─ config/
│  │  └─ env.ts              # Pembacaan variabel lingkungan Vite
│  ├─ features/
│  │  └─ todos/
│  │     ├─ components/      # Komponen khusus fitur todo (table, filter, dialog)
│  │     ├─ hooks/           # Hook bisnis seperti useTodos & useTodoForm
│  │     ├─ schemas/         # Validasi Joi
│  │     ├─ services/        # Service layer memanggil API + mapping
│  │     ├─ types/           # Definisi tipe domain todo
│  │     └─ utils/           # Mapper DTO ⇄ domain, helper lain
│  ├─ lib/
│  │  └─ utils.ts            # Util umum (clsx + tailwind merge)
│  ├─ pages/
│  │  └─ TodosPage.tsx       # Halaman utama dashboard todo
│  ├─ providers/
│  │  ├─ AppProviders.tsx    # Wrapper Toast + Suspense
│  │  └─ ErrorBoundary.tsx   # Penanganan error global
│  ├─ App.tsx                # Entry component
│  ├─ index.css              # Token Tailwind (shadcn)
│  └─ main.tsx               # Root render + penyusunan provider
├─ tailwind.config.js        # Konfigurasi Tailwind + plugin animate
├─ vite.config.ts            # Alias path src/ + plugin react
├─ package.json              # Dependensi
└─ README.md                 # Dokumen ini
```

## 3. Penjelasan Fungsi & Modul Penting

### 3.1 Lapisan API dan Service

- `src/api/client.ts` – Membuat instance `axios` dengan base URL dari environment, header JSON, timeout, serta interceptor yang mengubah error ke `ApiError` konsisten.
- `src/api/errors.ts` – Mendefinisikan kelas `ApiError` dan fungsi `toApiError` untuk parsing respon backend (status, message, errors field).
- `src/api/todoApi.ts` – Mengelola panggilan HTTP CRUD Todo: `fetchTodos`, `fetchTodo`, `createTodo`, `updateTodo`, dan `deleteTodo`.
- `src/features/todos/services/todoService.ts` – Service layer yang memanggil `todoApi`, sekaligus memetakan DTO API ke model domain menggunakan mapper.

### 3.2 Hooks Bisnis

- `useTodos` (`src/features/todos/hooks/useTodos.ts`)  
  Mengelola state daftar todo secara terpusat (loading, pagination, filters, error). Hook ini:
  - Menyusun query berdasarkan filter & pagination.
  - Mengambil data via `todoService.getTodos()` hanya ketika dependensi berubah (menghindari infinite fetch).
  - Menyediakan fungsi `createTodo`, `updateTodo`, `deleteTodo` yang memanggil API, mengubah state lokal, dan men-trigger fetch ulang.
- `useTodoForm` (`src/features/todos/hooks/useTodoForm.ts`)  
  Bertanggung jawab atas state form todo (value, error field per input, status submit). Menggunakan Joi (`validateTodoForm`) untuk validasi, mem-format payload ke format API, serta meng-handle error API agar tampil pada UI (toast/form alert).

### 3.3 Komponen Inti Fitur Todo

- `TodoFilters` – Komponen filter (search, status, priority) menggunakan shadcn `Select`, `Input`, `Button`.
- `TodoTable` – Tabel todo dengan badge status, highlight prioritas, dan aksi edit/hapus.
- `TodoFormDialog` – Dialog create/update todo lengkap dengan validasi field, error message, dan loading state.
- `TodoPagination` – Kontrol navigasi halaman (prev/next) berdasarkan metadata dari backend.
- `TodosPage` (`src/pages/TodosPage.tsx`) – Halaman utama yang merangkai filters, table, dialog, pagination, dan memanfaatkan `useTodos` serta toast feedback untuk notifikasi hasil aksi.

### 3.4 Providers & Error Handling

- `ErrorBoundary` – Menangkap error React di level root dan menampilkan pesan fallback + tombol reload.
- `ToastProviderWithState` & `Toaster` – Sistem notifikasi berbasis Radix Toast dengan state sendiri (limit 5 toast, dismiss logic). Digunakan di hooks agar user dapat langsung melihat feedback operasi CRUD.

### 3.5 Utilitas Lain

- `src/features/todos/utils/mappers.ts` – Fungsi penting untuk transformasi data (misal `mapTodo`, `mapPaginatedTodos`, `createInitialFormValues`, `toTodoPayload`). Menjamin domain object bersih dari detail DTO API.
- `src/features/todos/schemas/todoSchema.ts` – Schema Joi yang memastikan judul wajib, prioritas 1–5, status valid, dan due date tidak di masa lalu.

## 4. Alur Kerja Aplikasi

1. **Halaman dimuat** → `useTodos` menjalankan `fetchTodos()` sekali, memanggil endpoint `GET /api/v1/todos`.
2. **Filter/pagination berubah** → `fetchTodos()` dipanggil ulang dengan query parameter baru.
3. **Tambah/ubah todo** → `TodoFormDialog` memvalidasi input (Joi). Jika valid, `useTodoForm` memanggil `onSubmit` → `useTodos.createTodo/updateTodo`:
   - Mengirim payload ke API.
   - Menyisipkan data terbaru ke state lokal.
   - Men-trigger fetch ulang untuk menjaga sinkronisasi.
   - Menampilkan toast keberhasilan atau error.
4. **Hapus todo** → `useTodos.deleteTodo` panggil API `DELETE`, perbarui state, lalu toast notifikasi.
5. **Error Handling**: API error dipetakan ke `ApiError`. Pesan user friendly ditampilkan pada UI (alert/ toast). Error tak terduga ditangani `ErrorBoundary`.

## 5. Prasyarat Lingkungan

- Node.js ≥ 18.x
- NPM ≥ 9.x
- Backend Laravel (REST API) berjalan di host yang dapat diakses, contoh `http://localhost:8000`.
- Variabel lingkungan Vite (opsional) pada file `.env` frontend:
  ```env
  VITE_API_BASE_URL=http://localhost:8000
  VITE_API_PREFIX=/api/v1
  VITE_API_TIMEOUT=10000
  ```
  > Jika tidak diset, aplikasi default ke `http://localhost:8000/api/v1` dengan timeout 10 detik.

## 6. Cara Menjalankan Proyek

1. **Instal dependensi**
   ```bash
   npm install
   ```
2. **Jalankan aplikasi pengembangan**
   ```bash
   npm run dev
   ```
   Buka `http://localhost:5173` (atau port yang ditentukan Vite).
3. **Build produksi**
   ```bash
   npm run build
   ```
   Output berada di direktori `dist/`.
4. **Preview hasil build**
   ```bash
   npm run preview
   ```

## 7. Pengujian & Validasi

- **Linting**: aturan eslint dari template Vite (dapat dijalankan dengan `npm run lint`). Saat ini fokus pada menjaga TypeScript strict + integrasi shadcn.
- **Build Check**: `npm run build` memastikan seluruh modul bebas error TypeScript dan siap untuk produksi.
- **Manual Testing**: lakukan CRUD pada todo melalui UI, konfirmasi request di network tab, pastikan toast dan alert bekerja sesuai alur.

## 8. Integrasi dengan Backend

- Endpoint yang digunakan:
  - `GET /api/v1/todos` (mendukung query `status`, `priority`, `search`, `page`, `per_page`)
  - `POST /api/v1/todos`
  - `GET /api/v1/todos/{uuid}`
  - `PUT /api/v1/todos/{uuid}`
  - `DELETE /api/v1/todos/{uuid}`
- Pastikan backend telah menjalankan migrasi tabel `todos` beserta enum status yang sesuai (pending, in_progress, completed, archived).

## 9. Catatan Pengembangan Lanjutan

- Tambahkan autentikasi (mis. bearer token) jika backend sudah menyediakan mekanisme login.
- Pertimbangkan penggunaan React Query/TanStack Query jika ingin caching, invalidasi otomatis, dan pengelolaan status request lebih kaya.
- Perluas pengujian dengan unit test (Vitest/RTL) untuk komponen penting seperti `useTodos`, `TodoFormDialog`, dan `TodoFilters`.

---

Dokumen ini disusun agar dosen/pemeriksa dapat memahami struktur dan alur aplikasi secara cepat. Silakan hubungi pengembang Muhammad Deland Arjuna Putra bila memerlukan demo langsung atau integrasi tambahan.\*\*\* End Patch
