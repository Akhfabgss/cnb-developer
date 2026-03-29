---
title: "Fast Fashion: Geospatial Retail Platform"
date: "2026-03-28"
category: [Business, Website]
stack: ["Next.js", "Supabase", "OpenStreetMap", "GeoJSON", "Leaflet"]
thumbnail: "/portofolio/fast-fashion.png"
video_url: ""
app_url: ""
repo_url: "https://github.com/yyacyn/fast-fashion.git"
featured: true
---

## Tentang Fast Fashion

**Fast Fashion** adalah platform berbasis web geospasial yang dirancang untuk mempermudah pengguna dalam menemukan lokasi toko pakaian (distro/butik) secara presisi. Proyek ini hadir sebagai solusi atas kesulitan konsumen dalam memvisualisasikan persebaran toko fisik di wilayah tertentu. Dengan integrasi peta interaktif, pengguna tidak hanya melihat daftar toko, tetapi juga posisi geografisnya secara _real-time_.

### Tantangan Teknis

Tantangan utama dalam membangun sistem ini adalah menyajikan data lokasi yang banyak (titik koordinat) ke dalam peta tanpa memperlambat performa _render_ pada sisi _client_. Selain itu, sinkronisasi antara database relasional dengan format data geografis (GeoJSON) memerlukan penanganan khusus agar pemetaan aset toko menjadi akurat.

### Solusi & Fitur Utama

- **Interactive Web GIS:** Menggunakan **Leaflet** dan **OpenStreetMap** untuk menyajikan peta yang responsif dan interaktif.
- **Spatial Data Management:** Implementasi **GeoJSON** untuk merepresentasikan fitur geografis toko, sehingga data lokasi dapat dibaca dengan mudah oleh library peta.
- **Seamless Integration:** Memanfaatkan **Supabase** sebagai backend-as-a-service untuk penyimpanan data toko dan autentikasi yang cepat.
- **Location Filtering:** Fitur untuk memfilter toko berdasarkan kategori atau wilayah tertentu yang langsung terupdate pada tampilan peta.
- **Responsive Design:** Antarmuka yang dibangun dengan **Next.js**, memastikan pengalaman pengguna yang optimal baik di perangkat desktop maupun mobile.

### Cara Kerja (Workflow)

1.  **Data Fetching:** Sistem mengambil data koordinat dan informasi toko dari database **Supabase**.
2.  **GeoJSON Parsing:** Data mentah dikonversi menjadi format **GeoJSON** di sisi server/client.
3.  **Map Rendering:** Library **Leaflet** memetakan koordinat tersebut ke atas layer **OpenStreetMap** dalam bentuk _custom markers_.
4.  **User Interaction:** Pengguna dapat mengklik marker untuk melihat detail toko, alamat, serta navigasi menuju lokasi tersebut.




---
