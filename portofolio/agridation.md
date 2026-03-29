---
title: "Agridation: National Agriculture Competition Management System"
date: "2026-03-29"
category: [Education, Website]
stack: ["Laravel", "MySQL"]
thumbnail: "/portofolio/agridation-web.png"
video_url : ""
app_url: "https://www.agridation.com"
repo_url: " "
featured: true
---

## Tentang Agridation
**Agridation Website** adalah platform berbasis **web** yang dirancang untuk mengelola lomba Agridation, lomba nasional bertemakan pertanian yang diselenggarakan oleh seluruh himpunan mahasiswa vokasi IPB.

Sistem ini berfungsi sebagai pusat manajemen kompetisi, mulai dari pendaftaran peserta, pengumpulan submission, hingga proses penilaian oleh juri.

Platform ini mencakup:
* **Manajemen lomba terpusat**
* **Multi-stage submission system**
* **Scoring system untuk penilaian juri**
* **Role-based access untuk berbagai tipe pengguna (admin, juri, peserta)**

Dengan sistem ini, proses kompetisi menjadi lebih terstruktur, transparan, dan terkontrol.

---

### Problem Statement
Dalam penyelenggaraan lomba skala nasional, terdapat beberapa kendala umum:

* Proses pendaftaran dan pengumpulan berkas masih manual  
* Data peserta tersebar di berbagai platform  
* Sulit mengelola submission dalam beberapa tahap  
* Proses penilaian juri tidak terstandarisasi  
* Tidak adanya pembagian akses yang jelas antara panitia, juri, dan peserta  

Hal ini menyebabkan inefisiensi, potensi kesalahan data, serta kurangnya transparansi dalam proses lomba.

---

### Solusi yang Ditawarkan
Agridation hadir sebagai sistem terintegrasi dengan pendekatan berikut:

* **Sentralisasi Data:** Semua data peserta dan submission tersimpan dalam satu sistem  
* **Multi-Stage Submission:** Mendukung pengumpulan berkas dalam beberapa tahap  
* **Scoring System:** Juri dapat memberikan penilaian secara langsung dalam sistem  
* **Role-Based Access Control:** Hak akses dibedakan sesuai peran pengguna  
* **Manajemen Deadline:** Setiap tahap memiliki batas waktu yang terstruktur  

Pendekatan ini memastikan seluruh proses lomba berjalan lebih efisien dan transparan.

---

### Cara Kerja (Gambaran Umum)
1. Peserta melakukan registrasi dan login ke sistem  
2. Peserta mengunggah submission sesuai tahap yang aktif  
3. Admin mengelola tahapan, deadline, dan peserta  
4. Juri melakukan penilaian melalui sistem scoring  
5. Sistem menyimpan dan mengelola hasil penilaian secara terpusat  

---

### Tantangan dalam Pengembangan
Selama pengembangan sistem, terdapat beberapa tantangan utama:

* **Desain multi-role system** dengan hak akses yang berbeda  
* **Implementasi scoring system** yang fleksibel untuk berbagai kriteria penilaian  
* **Pengelolaan multi-stage submission**  
* **Validasi file upload dan data peserta**  
* **Menjaga performa saat banyak user mengakses sistem secara bersamaan**  

---

### Cara Mengatasi Tantangan
Pendekatan yang dilakukan untuk mengatasi kendala tersebut:

* Menerapkan **role-based access control (RBAC)** untuk membatasi akses fitur  
* Mendesain struktur database yang mendukung relasi antara peserta, submission, dan penilaian  
* Membuat sistem scoring yang modular agar mudah dikembangkan  
* Menggunakan validasi backend untuk menjaga integritas data  
* Mengoptimalkan query database untuk menjaga performa sistem  

---

### Dampak & Nilai Bisnis
Dengan implementasi Agridation, penyelenggara lomba dapat:

* Mengurangi proses manual dalam administrasi lomba  
* Meningkatkan transparansi dalam penilaian peserta  
* Mempermudah koordinasi antara panitia dan juri  
* Meningkatkan profesionalitas penyelenggaraan kompetisi skala nasional  

---