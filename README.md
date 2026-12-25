This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Menu dari aplikasi kasir

Halaman Menu dan bagian "Coba ini dulu" di Beranda membaca menu dari endpoint publik aplikasi kasir (be-kopi), jadi menu cukup diubah sekali di aplikasi kasir. Menu diambil oleh browser pengunjung (`lib/menu-api.ts`), karena situs ini static export tanpa server. Hanya papan "Tambahan" dan bagian "Bingung pilih?" yang masih statis di `lib/menu.ts`. Keduanya tidak tampil selama isinya masih dalam kurung siku.

- Alamat endpoint diatur lewat `NEXT_PUBLIC_MENU_API_URL` (lihat `.env.example`). Tanpa variabel ini, situs memakai `https://app.pojokcapy.com/api/public/menu`.
- Nilai `NEXT_PUBLIC_` dibekukan ke bundle JavaScript saat `pnpm run build`. Mengganti nilainya berarti build ulang. Di Cloudflare Workers Builds, isi variabel ini sebagai variabel build, bukan variabel runtime Worker.
- Untuk dev lokal, buat `.env.local` berisi baris di bawah, jalankan be-kopi di environment Development (CORS terbuka di sana), lalu jalankan ulang `pnpm run dev`:

  ```
  NEXT_PUBLIC_MENU_API_URL=http://localhost:5000/api/public/menu
  ```

- Menu muncul di web bila di aplikasi kasir dicentang "Tampil di website" dan statusnya aktif. Browser menyimpan respons selama 60 detik, jadi perubahan bisa butuh sekitar satu menit untuk terlihat.

### Foto menu

1. Taruh foto baru di `public/images/menu/`: persegi 800x800, format WebP.
2. Deploy situs, supaya fotonya bisa dibuka di `https://pojokcapy.com/images/menu/<nama-berkas>.webp`.
3. Isi URL lengkap itu di aplikasi kasir. URL yang tidak diawali `https://` diabaikan.

Untuk mengganti foto, pakai nama berkas baru lalu perbarui URL-nya di aplikasi kasir. Browser menyimpan foto selama satu hari (`public/_headers`), jadi berkas baru dengan nama lama bisa terlambat terlihat.

Papan menu yang belum punya foto sama sekali tampil sebagai baris teks. Di papan yang sebagian menunya berfoto, menu tanpa foto mendapat kotak kosong.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# Profile-capy
