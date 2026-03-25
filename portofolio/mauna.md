---
title: "Mauna: Real-time Sign Language Detection"
date: "2024-05-20"
category: [website, ai]
stack: ["Next.js", "TensorFlow.js", "MediaPipe", "Tailwind CSS"]
thumbnail: "/portofolio/mauna.png"
video_url : "https://www.youtube.com/watch?v=mjtUehEniWE"
app_url: "https://project-demo.com"
repo_url: "https://github.com/username/project"
featured: true
---

## Tentang Mauna
**Mauna** adalah aplikasi berbasis web yang dirancang untuk menjembatani komunikasi antara teman tuli dan masyarakat umum. Nama "Mauna" diambil dari bahasa Sanskerta yang berarti "keheningan". Proyek ini menggunakan kamera web untuk menerjemahkan gerakan tangan bahasa isyarat (SIBI/BISINDO) menjadi teks secara *real-time*.

### Tantangan Teknis
Tantangan terbesar dalam proyek ini adalah melakukan inferensi model machine learning di sisi *client* (browser) agar tetap ringan dan tidak *lagging*. 

### Solusi & Fitur
* **Hand Landmark Detection:** Menggunakan MediaPipe untuk mendeteksi 21 titik koordinat pada tangan.
* **Custom Model:** Integrasi model hasil training (Keras/Python) yang dikonversi ke format JSON menggunakan `tensorflowjs_converter`.
* **Low Latency:** Optimasi pemrosesan frame video sehingga mencapai 30+ FPS di perangkat standar.
* **Accessibility First:** UI yang kontras dan ramah bagi pengguna dengan disabilitas pendengaran.

### Cara Kerja (Workflow)
1.  **Input:** Mengambil stream video dari `getUserMedia` API.
2.  **Processing:** MediaPipe memetakan koordinat tangan setiap 30ms.
3.  **Classification:** Data koordinat dikirim ke model TensorFlow.js untuk diprediksi.
4.  **Output:** Hasil prediksi ditampilkan dalam bentuk teks di layar secara instan.


---

### Pengembangan Masa Depan
Saya berencana untuk menambahkan fitur *Sentence Builder* menggunakan NLP agar hasil terjemahan tidak hanya per-kata, tetapi menjadi kalimat yang utuh dan natural secara tata bahasa.

> "Teknologi paling berdaya ketika ia mampu memberikan suara bagi mereka yang tidak terdengar."

---