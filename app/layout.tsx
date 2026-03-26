import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/ui/navbar";
import { Phone, Mail } from "lucide-react";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // 1. Dasar & Brand
  title: {
    default: 'KodeHana - Solusi Digital Modern untuk Bisnis Anda',
    template: '%s | KodeHana' // Otomatis nambahin "| KodeHana" di belakang judul halaman lain
  },
  description: 'Agency pembuatan website modern, optimasi SEO, dan implementasi Machine Learning profesional.',
  metadataBase: new URL('https://www.kodehana.com'),
  
  // 2. Icon & Warna Browser
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  
  // 3. Open Graph Default (Jika di-share link home atau link tanpa meta)
  openGraph: {
    title: 'KodeHana - Solusi Digital Modern untuk Bisnis Anda',
    description: 'Solusi digital modern untuk bisnis Anda. Website, SEO, dan AI profesional.',
    url: 'https://www.kodehana.com',
    siteName: 'KodeHana',
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: '/web.png', // Pastikan file 1200x630px ada di public/
        width: 1200,
        height: 630,
        alt: 'KodeHana Digital Solutions',
      },
    ],
  },

  // 4. Twitter Default
  twitter: {
    card: 'summary_large_image',
    title: 'KodeHana - Digital Agency',
    images: ['/web.png'],
  },
  
  // 5. Verifikasi Google (PENTING!)
  verification: {
    google: 'x7tkh4-BTA2eyJwpS9VM6YJLJCwWYiZUrTdRIO3UMAI',
    other: {
      'msvalidate.01': ['05F5E73A7CDB66725EC5AF309F4D66E1'],
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans", inter.variable)}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        {/* Footer */}
        <footer className="w-full bg-white">
          {/* Top Section */}
          <div className="w-full py-16 px-4 md:px-8 border-b border-gray-200">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {/* Left - Logo & Description */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <img src="logo.png" alt="logo" className="w-40" />
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  </p>
                </div>

                {/* Middle - Navigation Links */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-900">Produk</h4>
                    <ul className="space-y-2">
                      <li><a href="#" className="text-gray-600 hover:text-primary transition">Home</a></li>
                      <li><a href="#" className="text-gray-600 hover:text-primary transition">About</a></li>
                      <li><a href="#" className="text-gray-600 hover:text-primary transition">Service</a></li>
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-900">Perusahaan</h4>
                    <ul className="space-y-2">
                      <li><a href="/portofolio" className="text-gray-600 hover:text-primary transition">Portfolio</a></li>
                      <li><a href="#" className="text-gray-600 hover:text-primary transition">Berita</a></li>
                      <li><a href="#" className="text-gray-600 hover:text-primary transition">Contact</a></li>
                    </ul>
                  </div>
                </div>

                {/* Right - Contact Info */}
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <Phone className="w-6 h-6 text-primary" />
                      <span className="text-gray-700 font-medium">+62 8123 4567 890</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <Mail className="w-6 h-6 text-primary" />
                      <span className="text-gray-700 font-medium">loremipsum@gmail.com</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="w-full py-6 px-4 md:px-8 0">
            <div className="max-w-6xl mx-auto flex items-center justify-between flex-col md:flex-row gap-6">
              {/* Copyright */}
              <p className="text-gray-400 text-sm">
                © 2025 Kodehana. All Rights Reserved.
              </p>

              {/* Social Media Icons */}
              <div className="flex items-center gap-4">
                <a href="#" className="w-10 h-10 bg-primary hover:bg-primary-dark text-white rounded-full flex items-center justify-center transition duration-300" title="Facebook">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-primary hover:bg-primary-dark text-white rounded-full flex items-center justify-center transition duration-300" title="LinkedIn">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-primary hover:bg-primary-dark text-white rounded-full flex items-center justify-center transition duration-300" title="Instagram">
                  <svg className="w-5 h-5" fill="#ffffff" viewBox="0 0 256 256" id="Flat" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> 
                    <path d="M128,82a46,46,0,1,0,46,46A46.05239,46.05239,0,0,0,128,82Zm0,68a22,22,0,1,1,22-22A22.02489,22.02489,0,0,1,128,150ZM176,20H80A60.06812,60.06812,0,0,0,20,80v96a60.06812,60.06812,0,0,0,60,60h96a60.06812,60.06812,0,0,0,60-60V80A60.06812,60.06812,0,0,0,176,20Zm36,156a36.04061,36.04061,0,0,1-36,36H80a36.04061,36.04061,0,0,1-36-36V80A36.04061,36.04061,0,0,1,80,44h96a36.04061,36.04061,0,0,1,36,36ZM196,76a16,16,0,1,1-16-16A16.01833,16.01833,0,0,1,196,76Z"></path> </g>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
