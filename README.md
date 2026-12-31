# Pipheroes — Bahasa Indonesia

Repository tujuan publikasi website Pipheroes berbahasa Indonesia.

- **Website:** https://idd.pipheroes.com/
- **Bahasa:** Bahasa Indonesia
- **Locale:** `id`
- **Sumber konten utama:** [pipheroes-blog](https://github.com/pipheroes/pipheroes-blog)

## Peran repository ini

Repository ini menjadi tujuan deployment untuk versi Bahasa Indonesia. Artikel dan halaman dikelola di repository utama `pipheroes-blog`, bukan ditulis atau diedit secara manual di sini.

Workflow deployment di `pipheroes-blog` akan membangun situs dan mengirim hasil build dari `dist/id/` ke branch `gh-pages` repository ini.

## Deployment

1. Pastikan GitHub Pages diatur ke **Deploy from a branch**.
2. Pilih branch `gh-pages` dan folder `/(root)`.
3. Custom domain harus tetap `idd.pipheroes.com`.
4. File `CNAME` pada hasil deployment harus berisi domain tersebut.

Deployment otomatis memerlukan Actions secret `PIPHEROES_DEPLOY_TOKEN` pada repository utama, dengan izin Contents read/write untuk repository ini.

## Pengelolaan konten

Tambahkan dan perbarui artikel berbahasa Indonesia melalui repository utama:

- [Pipheroes Blog](https://github.com/pipheroes/pipheroes-blog)

Hanya konten berstatus `published` yang masuk ke build produksi. Konten draft tidak diterbitkan.

## Catatan

- Repository ini khusus untuk output website Bahasa Indonesia.
- Jangan mengubah DNS atau domain Blogger yang sudah aktif melalui repository ini.
- Pengaturan DNS dan GitHub Pages dilakukan secara terpisah dari proses build.
