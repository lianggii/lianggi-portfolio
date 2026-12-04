# Portofolio Abimanyu Lianggi

Website portofolio statis dengan Astro. Beranda adalah hub, sementara tiap bidang punya halaman dan nuansa warna sendiri. Bahasa default English ada di `/`, dan versi Indonesia ada di `/id/`.

## Halaman

- Hub: `/` dan `/id/`
- Art / lyven: `/art/` dan `/id/art/`
- Music / liang: `/music/` dan `/id/music/`
- Design / bim: `/design/` dan `/id/design/`
- Android & software / lianggii: `/dev/` dan `/id/dev/`

Semua halaman memakai jalur dalam satu domain, `lianggi.my.id`. Tata letaknya tetap responsif untuk ponsel dan desktop. Lianggi Tech tetap berada di website profesionalnya sendiri.

## Jalankan lokal

```sh
pnpm install
pnpm dev
```

Untuk membuat file statis siap hosting:

```sh
pnpm build
```

Hasilnya ada di folder `dist/`. Situs memakai domain utama `lianggi.my.id` dan konfigurasi deploy GitHub Pages ada di `.github/workflows/deploy.yml`.

## Publikasi

- Push ke branch `main` akan menjalankan build dan deploy GitHub Pages.
- Untuk GitHub Free, repository Pages perlu bersifat public.
- Atur custom domain `lianggi.my.id` di Settings → Pages pada repository baru portofolio. Jangan gunakan atau ubah repository `lianggii.github.io`; itu tetap untuk halaman dukungan lama.
- DNS domain apex `lianggi.my.id` perlu diarahkan ke GitHub Pages sebelum HTTPS dapat aktif.

## Ubah konten

- Teks English dan Indonesia ada di `src/components/PortfolioPage.astro`.
- Link dan label navigasi ada di `src/components/SiteHeader.astro`.
- Karya art, musik, dan design masih ditandai sebagai placeholder. Ganti dengan aset asli saat siap.
- Abimanyu Lianggi adalah nama personal; `lianggii` adalah nickname developer untuk Android/software di `/dev/`, `lyven` untuk art, `liang` untuk musik, dan `bim` untuk desain grafis/komunikasi visual.
- `Flow` tetap nama repo saat ini; `Softly Forward` masih rencana nama baru.
- Domain utama: `lianggi.my.id`. Dukungan universal: Trakteer `https://trakteer.id/lianggi` dan Ko-fi `https://ko-fi.com/lianggi`.
