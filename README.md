# React Clean Architecture Template

Template starter project frontend **React + TypeScript + Vite + Tailwind CSS** menggunakan pola **Feature-Based Clean Architecture** yang selaras dengan lifecycle React, siap terhubung ke backend REST API kamu.

## Architecture

![React Clean Architecture](react_clean_architecture.png)

### Alur Arsitektur (1–8)

- **App & Providers (`src/app/`)** — Menginisialisasi routing (`React Router`), `QueryClientProvider` (TanStack Query), dan global toast (`Sonner`).
1. **User / Browser → Router & Pages** — User mengakses URL aplikasi yang diarahkan `src/app/router.tsx` ke halaman di `src/pages/`.
2. **Router & Pages → Components (UI)** — Halaman merender komponen UI (Tailwind CSS) dari `src/features/<domain>/components/` atau `src/components/ui/`.
3. **Components (UI) → Schemas & Types** — Komponen menggunakan TypeScript interface dan validasi schema (`Zod`) untuk props dan form (`React Hook Form`).
4. **Components (UI) → Hooks (Logic)** — Komponen memanggil custom hook di `src/features/<domain>/hooks/` untuk state dan aksi bisnis (tanpa memanggil Axios langsung di JSX).
5. **Hooks (Logic) → Schemas & Types** — Hook memvalidasi payload dan mengetikkan data response menggunakan schema/type fitur atau `src/types/`.
6. **Hooks (Logic) → API Services** — Hook membungkus `TanStack Query` (`useQuery` / `useMutation`) untuk memanggil fungsi HTTP di `src/features/<domain>/api/` (otomatis *cache* dan *abort* saat *unmount*).
7. **API Services → Backend API** — Layer API mengirim request melalui instance Axios terpusat di `src/lib/api-client.ts` ke Backend API.
8. **Hooks (Logic) → Client Store *(Opsional)*** — Untuk global client state (auth session, theme, UI state), hook berkomunikasi dengan `Zustand` di `src/stores/`.

---

## Tech Stack

| Komponen | Teknologi |
| :--- | :--- |
| **Core** | [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) + [Vite](https://vite.dev/) |
| **Routing** | [React Router DOM](https://reactrouter.com/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) + `clsx` + `tailwind-merge` |
| **Icons & Motion** | [Lucide React](https://lucide.dev/), [React Icons](https://react-icons.github.io/react-icons/), [Motion](https://motion.dev/), [Sonner](https://sonner.emilkowal.ski/) |
| **Server State & HTTP** | [TanStack Query](https://tanstack.com/query) + [Axios](https://axios-http.com/) |
| **Client State** | [Zustand](https://zustand-demo.pmnd.rs/) |
| **Form & Validation** | [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) |
| **Testing & Lint** | [Vitest](https://vitest.dev/) + Testing Library + ESLint + Prettier |

---

## Folder Structure

```text
react-clean-architecture/
├── public/                       # Static files (favicon, robots.txt)
├── src/
│   ├── app/                      # App.tsx, router.tsx, providers.tsx
│   ├── assets/
│   │   ├── icons/                # Custom SVG / icon assets
│   │   └── images/               # Static image assets
│   ├── components/
│   │   ├── common/               # Shared composite components (Loading, EmptyState, Error)
│   │   ├── layout/               # Shared layout (Navbar, Sidebar, MainLayout)
│   │   └── ui/                   # Shared UI primitives (Button, Input, Modal)
│   ├── config/                   # routes.ts (route constants & app config)
│   ├── features/
│   │   ├── api/                  # Feature API services (Axios + AbortSignal)
│   │   ├── components/           # Feature-specific UI components
│   │   ├── hooks/                # Feature custom hooks (TanStack Query, React Hook Form)
│   │   ├── schemas/              # Zod validation schemas
│   │   └── types/                # Feature TypeScript interfaces & DTOs
│   ├── hooks/                    # Shared custom hooks global
│   ├── lib/                      # api-client.ts, query-client.ts, cn.ts, env.ts
│   ├── pages/                    # HomePage.tsx, NotFoundPage.tsx
│   ├── stores/                   # Global client state (Zustand)
│   ├── test/                     # Setup Vitest & tests
│   ├── types/                    # Global TypeScript interfaces (api.ts)
│   ├── utils/                    # Pure helper functions
│   ├── index.css                 # Tailwind CSS entry
│   └── main.tsx                  # React root entry
├── .env                          # Environment lokal (ignored)
├── .env.example                  # Template variabel environment
├── .gitignore
├── index.html
├── package.json
├── react_clean_architecture.png
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## Getting Started

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/habibdefunc/react-clean-architecture.git nama-project-baru
cd nama-project-baru
npm install
```

### 2. Konfigurasi Environment (`.env`)

```bash
# macOS / Linux / Git Bash
cp .env.example .env

# Windows PowerShell
Copy-Item .env.example .env
```

Lalu isi `VITE_APP_NAME` dan `VITE_API_BASE_URL` di `.env` sesuai environment lokal Anda.

### 3. Jalankan Development Server

```bash
npm run dev
```

Buka **`http://localhost:5173`** di browser untuk melihat halaman awal **Hello React**.

### 4. Build, Lint & Test

```bash
# Jalankan unit / component test
npm test

# Cek linting
npm run lint

# Typecheck & production build
npm run build
```

---

## Cara Mengembangkan Fitur Baru

1. Buat folder domain baru di `src/features/<nama-fitur>/`.
2. Tambah schema Zod & TypeScript interface di `schemas/` atau `types/`.
3. Tambah fungsi HTTP (Axios + `AbortSignal`) di `api/`.
4. Tambah custom hook (`useQuery` / `useMutation` / `useForm`) di `hooks/`.
5. Tambah komponen UI (Tailwind CSS) di `components/`.
6. Sambungkan fitur ke halaman di `src/pages/`, tambahkan path-nya di `src/config/routes.ts`, dan daftarkan di `src/app/router.tsx`.
7. Tambah test di `src/test/` atau sejajar dengan komponen, lalu jalankan `npm test`.
