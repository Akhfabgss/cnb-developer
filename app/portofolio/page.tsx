import BlurText from '@/components/ui/blur-text'
import GridPattern from '@/components/ui/grid-pattern'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Portofolio Project',
  description: 'Eksplorasi karya digital C&B Developer, mulai dari aplikasi AI Bahasa Isyarat (Mauna) hingga solusi web modern berbasis Next.js.',
  openGraph: {
    title: 'Koleksi Project Digital & AI | C&B Developer',
    description: 'Lihat bagaimana kami membangun solusi inovatif dengan teknologi terbaru.',
    url: 'https://www.C&B Developer.com/portofolio',
    type: 'website',
    images: [
      {
        url: '/og-portfolio.png',
        width: 1200,
        height: 630,
        alt: 'Daftar Portofolio C&B Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Portofolio Digital C&B Developer',
    description: 'Showcase project Next.js, AI, dan Machine Learning.',
    images: ['/og-portfolio.png'],
  },
}

interface Portfolio {
  id: number
  title: string
  description: string
  image: string
  slug: string
  link: string
}

async function getPortfolios(): Promise<Portfolio[]> {
  try {
    const portfolios = require('@/data/portofolios.json')
    return portfolios.portofolios
  } catch (error) {
    console.error('Error loading portfolios:', error)
    return []
  }
}

export default async function PortfolioPage() {
  const portfolios = await getPortfolios()

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="w-full pt-20 md:pt-32 px-4 md:px-8 mx-auto  bg-gradient-to-b from-white to-gray-50 relative overflow-hidden min-h-[300px] flex flex-col justify-center">
        <div className="max-w-6xl mx-auto text-center mb-16 mt-16 md:mt-0">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-primary">Portfolio</span> Kami
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Koleksi proyek yang telah kami kerjakan untuk berbagai klien. Dari website modern hingga aplikasi mobile inovatif.
          </p>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="w-full py-20 md:py-32 px-4 md:px-8 mx-auto bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolios.map((portfolio) => (
              <Link
                key={portfolio.id}
                href={`/portofolio/${portfolio.slug}`}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl bg-gray-100 aspect-video mb-4 transition-transform duration-300 hover:scale-105">
                  {portfolio.image ? (
                    <Image
                      src={portfolio.image}
                      alt={portfolio.title}
                      fill
                      className="object-cover transition-opacity duration-300 group-hover:opacity-90"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                      <span className="text-gray-400">No image</span>
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">
                    {portfolio.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {portfolio.description}
                  </p>
                  <div className="pt-2 flex items-center gap-2 text-primary font-semibold text-sm group-hover:translate-x-1 transition-transform">
                    Lihat Detail
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}