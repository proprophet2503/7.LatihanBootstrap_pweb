# Portal Login Mahasiswa ITS

Aplikasi web sederhana untuk autentikasi mahasiswa Institut Teknologi Sepuluh Nopember (ITS) Surabaya, dibangun menggunakan HTML, CSS, dan Bootstrap 5.

---

## Struktur File

```
its-login/
├── index.html      → Halaman utama (login + dashboard)
├── style.css       → Gaya tampilan custom
├── script.js       → Logika login & interaksi
├── logo-its.png    → Logo ITS 
└── README.md       → Dokumentasi
```

---

## Fitur

| Fitur | Keterangan |
|---|---|
| Form Login | Input NRP + kata sandi dengan validasi |
| Toggle Password | Tampilkan/sembunyikan kata sandi |
| Loading State | Animasi tombol saat memverifikasi |
| Pesan Error | Notifikasi jika NRP/password salah |
| Dashboard | Halaman selamat datang setelah login berhasil |
| Info Mahasiswa | Nama, departemen, IPK, SKS, mata kuliah |
| Logout | Kembali ke halaman login & reset form |
| Responsif | Tampil baik di desktop maupun mobile |

---

## Akun Demo (Simulasi)

> Akun berikut hanya untuk demonstrasi. Sistem ini **tidak terhubung** ke database ITS yang sebenarnya.

| NRP | Kata Sandi | Nama |
|---|---|---|
| `5025211001` | `mahasiswa123` | Ahmad Rizky Pratama |
| `5025211002` | `its2024` | Siti Nur Rahmawati |
| `5025221010` | `hello123` | Budi Santoso |

---


---

## Teknologi

- **HTML5** — Struktur halaman
- **CSS3** — Animasi, variabel warna, desain responsif
- **Bootstrap 5.3** — Komponen UI & grid
- **Bootstrap Icons 1.11** — Ikon antarmuka
- **Vanilla JavaScript** — Logika autentikasi (simulasi)

