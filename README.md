Aplikasi ini adalah website manajemen data event, kategori, dan pembicara untuk acara seperti workshop atau festival secara real-time. Sistemnya dibuat terpisah antara bagian depan dan bagian belakang. Sisi frontend menggunakan React, sedangkan sisi backend memakai Express.js yang dibantu oleh Prisma ORM untuk menghubungkan kode program langsung ke database PostgreSQL yang di-hosting di Supabase.

## Fitur Utama Aplikasi

Website ini punya halaman ringkasan utama atau dashboard yang otomatis menampilkan semua daftar event yang paling baru dibuat.

Selain itu, ada menu khusus untuk mengelola kategori event. Di menu ini, kita bisa menambah, melihat, mengedit, dan menghapus nama kategori langsung di tempat tanpa perlu membuat halaman web memuat ulang dari awal.

Fitur serupa juga ada di menu manajemen pembicara. Kita bisa memasukkan nama pemateri, gelar akademis, hingga keahlian mereka, lengkap dengan tombol untuk mengubah atau menghapus datanya langsung dari tabel. Semua data ini sudah saling terhubung dengan aman, jadi setiap event pasti terikat dengan kategori dan pembicara yang tepat berkat bantuan Prisma ORM.

## Teknologi yang Digunakan

Untuk tampilan depan atau frontend, proyek ini dibangun menggunakan React yang dipadukan dengan TypeScript agar kodenya lebih terstruktur. Desain antar mukanya memakai Tailwind CSS supaya proses styling jadi lebih cepat, ikon-ikonnya menggunakan pustaka Lucide React, dan perpindahan antar halaman diatur menggunakan React Router DOM.

Untuk bagian sistem belakang atau backend dan database, proyek ini berjalan di atas Node.js versi dua puluh atau dua puluh dua ke atas. Framework dasarnya memakai Express.js berbasis TypeScript, sedangkan untuk berkomunikasi dengan database kita menggunakan ORM Prisma versi enam. Semua data yang diinput akan disimpan di dalam database PostgreSQL milik layanan Supabase.

## Struktur Folder Proyek

Folder utama proyek ini dibagi menjadi dua bagian besar, yaitu folder backend dan folder frontend. Di dalam folder backend, terdapat folder prisma yang menyimpan file bernama schema.prisma untuk mengatur rancangan tabel database. Ada juga folder src dengan file index.ts yang berisi semua alamat endpoint API dan perintah logika database. Jangan lupa ada file .env untuk menyimpan alamat rahasia database Supabase serta file package.json sebagai daftar modul backend.

Sementara itu, di dalam folder frontend terdapat folder src yang berisi folder bernama Pages. Di dalamnya ada file DashboardCategory.tsx untuk mengatur halaman kelola kategori, file DashboardSpeaker.tsx untuk mengatur halaman tabel pembicara, file main.tsx sebagai gerbang utama jalannya aplikasi, dan file package.json untuk daftar modul frontend.

## Cara Install dan Menjalankan Proyek

Langkah pertama yang harus dilakukan adalah menyiapkan database di Supabase. Anda perlu membuat akun dan proyek baru di website Supabase, lalu salin alamat database Anda yang terletak di bagian bernama Transaction Connection String pada halaman pengaturan database.

Langkah kedua adalah menyalakan backend. Buka terminal komputer Anda, lalu masuk ke folder backend dengan mengetik perintah cd backend, kemudian instal semua modul yang dibutuhkan dengan perintah npm install. Setelah selesai, buat sebuah file baru bernama .env di dalam folder backend tersebut dan tulis variabel DATABASE_URL yang diisi dengan alamat database Supabase yang sudah Anda salin sebelumnya. Supaya struktur tabelnya masuk ke database, jalankan perintah npx prisma db push. Terakhir, nyalakan server backend dengan perintah npm run dev. Server backend Anda sekarang sudah aktif dan berjalan di alamat http://localhost:5000.

Langkah ketiga adalah menyalakan frontend. Buka jendela terminal baru di komputer Anda, lalu masuk ke folder frontend dengan perintah cd frontend. Ketik perintah npm install untuk memasang semua pustaka tampilan yang diperlukan. Jika proses instalasi sudah selesai, cukup jalankan perintah npm run dev. Link lokal untuk membuka website Anda akan langsung muncul di terminal, biasanya di alamat http://localhost:5173.

## Alamat Endpoint API Backend

Aplikasi backend ini menyediakan beberapa alamat rute atau endpoint API yang bisa dipanggil oleh frontend sesuai kebutuhan datanya. Untuk urusan event, frontend bisa memanggil metode GET ke rute /api/events untuk mengambil semua data event, metode POST ke rute /api/events jika ingin membuat event baru, metode PUT ke rute /api/events/:id untuk mengubah data event tertentu, dan metode DELETE ke rute /api/events/:id untuk menghapus event berdasarkan ID-nya.

Untuk urusan kategori, ada metode GET ke rute /api/categories untuk melihat seluruh daftar kategori, metode POST ke rute /api/categories untuk mendaftarkan kategori baru, metode PUT ke rute /api/categories/:id untuk mengganti nama kategori, dan metode DELETE ke rute /api/categories/:id jika ingin menghapus kategori tersebut dari database.

Untuk urusan data pembicara, tersedia metode GET ke rute /api/pembicara untuk memuat semua list pemateri, metode POST ke rute /api/pembicara untuk menambah pembicara baru, metode PUT ke rute /api/pembicara/:id untuk mengedit biodata pembicara, dan metode DELETE ke rute /api/pembicara/:id untuk menghapus data pembicara tertentu sesuai ID yang dikirim.