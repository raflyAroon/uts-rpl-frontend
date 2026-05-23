# SIMADA e-Purchasing - Frontend

Aplikasi frontend untuk Sistem Informasi Manajemen Pengadaan Barang/Jasa Kabupaten Kebumen – Modul e-Purchasing.

## Tech Stack

Next.js 14 (App Router), TypeScript, Tailwind CSS + shadcn/ui, Zustand (persist localStorage), Axios, React Hook Form + Zod, Recharts, Sonner (toast).

## Prasyarat

Node.js >= 18.17, npm atau yarn, backend API berjalan di `http://localhost:8000` (atau sesuai konfigurasi).

## Instalasi

1. Clone repository: `git clone https://github.com/raflyAroon/uts-rpl-frontend.git` lalu `cd uts-rpl-frontend`
2. Install dependencies: `npm install`
3. Buat file `.env.local`: `NEXT_PUBLIC_API_URL=http://localhost:8000/api`
4. Jalankan development server: `npm run dev`
5. Buka `http://localhost:3000`

## Build untuk Production

`npm run build` lalu `npm start`

## Struktur Folder

- `src/app/(auth)/login/` – halaman login (tanpa sidebar)
- `src/app/(main)/dashboard/` – dashboard charts & budget
- `src/app/(main)/products/` – katalog produk
- `src/app/(main)/cart/` – keranjang belanja
- `src/app/(main)/orders/` – daftar & detail pesanan
- `src/app/(main)/approvals/` – persetujuan (admin/ppk)
- `src/app/(main)/reports/` – export Excel
- `src/app/(main)/products/manage/` – kelola produk (admin/vendor)
- `src/components/ui/` – shadcn/ui components
- `src/components/sidebar.tsx`, `navbar.tsx`, `product-card.tsx`, `order-status-badge.tsx`
- `src/lib/api.ts` – Axios instance dengan token
- `src/store/authStore.ts` – Zustand store (user & token)
- `src/hooks/useAuth.ts` – auth guard & role check
- `src/types/index.ts` – TypeScript interfaces

## Autentikasi

Token disimpan di localStorage (key `auth-storage`). Axios interceptor menyisipkan `Bearer token`. Hook `useAuth` redirect ke `/login` jika token tidak ada. `useRequireRole` untuk membatasi akses halaman berdasarkan role.

## Role-Based Access

- Dashboard: semua role
- Katalog Produk: semua role
- Keranjang: ppk, pejabat_pengadaan
- Pesanan Saya: semua role
- Persetujuan: admin, ppk
- Laporan: admin, ppk
- Kelola Produk: admin, vendor

## User Demo (Seeder)

- Admin: admin@simada.go.id / password123
- PPK: budi.ppk@simada.go.id / password123, siti.ppk@simada.go.id / password123
- Pejabat Pengadaan: andi.pejabat@simada.go.id / password123
- Vendor: vendor1@example.com / password123, vendor2@example.com / password123

## Fitur Cetak PDF

Purchase Order (PO) tersedia di halaman detail pesanan. Berita Acara Serah Terima (BAST) hanya jika status `selesai`. PDF dihasilkan oleh backend (DomPDF) dan diunduh via blob.

## Laporan Excel

Hanya untuk role admin dan ppk. Dapat difilter berdasarkan rentang tanggal. Output: `laporan_pesanan.xlsx`.

## Menyelesaikan Masalah Umum

- **Login tidak mengirim request**: periksa `.env.local` dan pastikan `NEXT_PUBLIC_API_URL` benar. Cek console error. Coba login manual tanpa react-hook-form.
- **CORS error**: pastikan backend mengizinkan `http://localhost:3000` di `config/cors.php`, restart backend.
- **Styling tidak muncul**: jalankan `npx shadcn@latest add button card ...` untuk komponen yang hilang.
- **Build gagal karena TypeScript**: pastikan semua tipe terdefinisi di `src/types/index.ts`, jalankan `npx tsc --noEmit`.

## Integrasi dengan Backend

Base URL: `http://localhost:8000/api`, endpoints sesuai README backend.

## Daftar Dependencies Utama

next, react, react-dom, typescript, tailwindcss, axios, zustand, react-hook-form, zod, recharts, sonner, lucide-react.

## Developer

Muhammad Rafly Arif – NIM 1222001018 – Universitas Bakrie – UTS RPL 2026

## Lisensi

Akademis untuk keperluan Ujian Tengah Semester.