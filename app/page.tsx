import BlurText from '@/components/ui/blur-text'
import GridPattern from '@/components/ui/grid-pattern'
import { Marquee, MarqueeContent, MarqueeFade, MarqueeItem } from '@/components/ui/marquee'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion'
import { Globe, Smartphone, Briefcase, Settings } from 'lucide-react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Link from 'next/link'

interface BlogItem {
  id: number
  slug: string
  title: string
  date: string
  category: string[]
  description: string
  image: string
  author: string
}

async function getBlogs(): Promise<BlogItem[]> {
  try {
    const blogs = require('@/data/blogs.json')
    return blogs.blogs
  } catch (error) {
    console.error('Error loading blogs:', error)
    return []
  }
}

export default async function Home() {
  const blogs = await getBlogs()

  const dateFormatter = new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="w-full pt-20 md:pt-32 px-4 md:px-8 mx-auto bg-white relative overflow-hidden">
        <div className="max-w-[1200px] mx-auto relative z-10 mt-16 md:mt-0">
          {/* Title */}
          <div className="text-center mb-8 md:mb-12">
            <BlurText
              text="Bangun Masa Depan Digital Bisnis Anda Bersama C&B Developer"
              delay={50}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900"
              animateBy="letters"
              direction="top"
              highlightFromIndex={46}
              highlightClassName="text-primary-light"
            />
          </div>

          {/* Content Below Headline - Centered */}
          <div className="flex flex-col items-center text-center mb-8 md:mb-16 space-y-8">
            {/* Description */}
            <div className=" max-w-2xl">
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                Dari ide kreatif hingga solusi nyata. Kami membantu UMKM dan korporasi menciptakan ekosistem digital (Website & Apps) yang skalabel, aman, dan memikat pengguna.
              </p>
            </div>

            {/* CTA*/}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/6287899235711"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary hover:bg-primary-dark text-white font-bold py-3 px-6 rounded-lg transition duration-300 text-center"
              >
                Konsultasi Gratis Sekarang
              </a>
              <button className="bg-transparent hover:bg-primary-light text-primary hover:text-white font-bold py-3 px-6 rounded-lg border border-primary transition duration-300">
                Lihat Portofolio
              </button>
            </div>
          </div>

          {/* Image */}
          <div className="w-full flex justify-center">
            <div className="w-full md:w-[90%] ">
              <img 
                src="/hero.png" 
                alt="UI Kit Landing Page"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Clients Section */}
      <section className="w-full py-20 px-4 md:px-8 bg-primary-light relative">
        <div className="w-full mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Dipercaya oleh Berbagai Industri
            </h2>
            <p className="text-lg text-blue-50 max-w-2xl mx-auto">
              Lebih dari 100+ mitra telah mempercayakan transformasi digital mereka kepada kami.
            </p>
          </div>

          <Marquee>
            <MarqueeFade side="left" className=" from-primary-light to-transparent" />
            <MarqueeContent speed={40}>
              {[
                'logo/logo-mitraproperty.png',
                'logo/logo-dinkes.png',
                'logo/logo-explora.png',
                'logo/logo-Pixelune.png',
                'logo/logo-InspiraDaya.png',
                'logo/logo-kodehana.png',
                'logo/logo-nilacare.png',
                'logo/logo-giziku.png',
                'logo/logo-omegajala.jpg',
                'logo/logo-emeng.png',
              ].map((logo, i) => (
                <MarqueeItem key={i} className="mx-6">
                  <div className="flex items-center justify-center h-32 w-48  grayscale opacity-80 hover:opacity-100 transition-opacity overflow-hidden ">
                    <img 
                      src={`/${logo}`} 
                      alt={`Client ${i + 1}`}
                      className="h-full w-full object-contain"
                    />
                  </div>
                </MarqueeItem>
              ))}
            </MarqueeContent>
            <MarqueeFade side="right" className=" from-primary-light to-transparent" />
          </Marquee>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="w-full py-20 px-4 md:px-8 bg-gray-50 relative">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-start gap-8 md:gap-12">
            {/* Left Content */}
            <div className="w-full md:w-1/2 flex flex-col justify-center space-y-6">
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                  Tentang <span className="text-primary">C&B Developer</span>
                </h2>
                <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-4">
                  C&B Developer adalah creative IT agency yang berfokus pada transformasi digital untuk bisnis di Indonesia. Kami menggabungkan kreativitas, teknologi terkini, dan pemahaman mendalam terhadap kebutuhan pasar lokal.
                </p>
                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                  Dengan pengalaman bertahun-tahun melayani ratusan klien dari berbagai industri, kami berkomitmen menghadirkan solusi digital yang tidak hanya indah secara visual, tetapi juga fungsional, skalabel, dan mampu mendorong pertumbuhan bisnis Anda ke level berikutnya.
                </p>
              </div>
            </div>

            {/* Right - Image Carousel */}
            <div className="w-full md:w-1/2 relative">
              <div className="relative rounded-2xl overflow-hidden h-64 md:h-80 lg:h-96 bg-gray-200 group">
                {/* Main Image */}
                <img
                  src="/hero.png"
                  alt="About C&B Developer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services - Bento Grid */}
      <section id="services" className="w-full py-20 px-4 md:px-8 bg-gray-50 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Layanan Kami
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
            {/* Website Development - Large */}
            <div 
              className="md:col-span-2 border-2 border-dashed border-gray-200 md:row-span-2 rounded-2xl p-8 flex flex-col justify-end hover:shadow-xl transition-shadow duration-300 cursor-pointer group relative overflow-hidden"
              style={{
                backgroundImage: 'url(/layanan1.jpg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="absolute inset-0 backdrop-blur-xs group-hover:backdrop-blur-none rounded-2xl transition-all duration-300"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/60 to-transparent pointer-events-none rounded-2xl"></div>
              <div className="relative z-10">
                <div className="w-16 h-16  rounded-full flex items-center justify-center mb-4 opacity-90 group-hover:opacity-100 transition-opacity">
                  <Globe className="w-14 h-14 text-gray-900" />
                </div>
                <h3 className="text-3xl font-bold mb-3 text-gray-900">Website Development</h3>
                <p className="text-gray-800 leading-relaxed">Landing page yang konversif hingga E-commerce yang kompleks.</p>
              </div>
            </div>

            {/* Mobile App Development */}
            <div 
              className="md:row-span-2 border-2 border-dashed border-gray-200 rounded-2xl p-6 flex flex-col justify-end hover:shadow-xl transition-shadow duration-300 cursor-pointer group relative overflow-hidden"
              style={{
                backgroundImage: 'url(/layanan2.webp)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="absolute inset-0 backdrop-blur-xs group-hover:backdrop-blur-none rounded-2xl transition-all duration-300"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/60 to-transparent pointer-events-none rounded-2xl"></div>
              <div className="relative z-10">
                <div className="w-14 h-14  rounded-full flex items-center justify-center mb-4 opacity-90 group-hover:opacity-100 transition-opacity">
                  <Smartphone className="w-14 h-14 text-gray-900" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Mobile App</h3>
                <p className="text-sm text-gray-800 leading-relaxed">Aplikasi Android & iOS dengan pengalaman pengguna yang mulus.</p>
              </div>
            </div>

            {/* Bisnis Digital */}
            <div 
              className="border-2 border-dashed border-gray-200 rounded-2xl p-6 flex flex-col justify-end hover:shadow-xl transition-shadow duration-300 cursor-pointer group relative overflow-hidden"
              style={{
                backgroundImage: 'url(/layanan3.jpg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="absolute inset-0 backdrop-blur-xs group-hover:backdrop-blur-none rounded-2xl transition-all duration-300"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/60 to-transparent pointer-events-none rounded-2xl"></div>
              <div className="relative z-10">
                <div className="w-14 h-14  rounded-full flex items-center justify-center mb-4 opacity-90 group-hover:opacity-100 transition-opacity">
                  <Briefcase className="w-14 h-14 text-gray-900" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Bisnis Digital</h3>
                <p className="text-sm text-gray-800 leading-relaxed">Strategi digital untuk maksimalkan ROI.</p>
              </div>
            </div>

            {/* Custom Software - Wide */}
            <div 
              className="md:col-span-2 border-2 border-dashed border-gray-200 rounded-2xl p-8 flex flex-col justify-end hover:shadow-xl transition-shadow duration-300 cursor-pointer group relative overflow-hidden"
              style={{
                backgroundImage: 'url(/layanan4.jpg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="absolute inset-0 backdrop-blur-xs group-hover:backdrop-blur-none rounded-2xl transition-all duration-300"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/60 to-transparent pointer-events-none rounded-2xl"></div>
              <div className="relative z-10">
                <div className="w-16 h-16  rounded-full flex items-center justify-center mb-4 opacity-90 group-hover:opacity-100 transition-opacity">
                  <Settings className="w-14 h-14 text-gray-900" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">Custom Software</h3>
                <p className="text-gray-800 leading-relaxed">Solusi perangkat lunak spesifik untuk kebutuhan operasional unik Anda.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="w-full py-20 px-4 md:px-8 bg-primary rounded-4xl relative">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Portfolio
              </h2>
            </div>
            <p className="text-lg text-blue-100">
              Berikut adalah beberapa project yang pernah di kerjakan oleh C&B Developer
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-3 mb-12">
            {['All', 'Website', 'Mobile App', 'AI'].map((filter, i) => (
              <button
                key={i}
                className={`px-6 py-2 rounded-full font-semibold transition duration-300 ${
                  i === 0
                    ? 'bg-white text-primary'
                    : 'border-2 border-white text-white hover:bg-white hover:text-primary'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Portfolio Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              {
                title: 'Website E-Commerce Fashion',
                description: 'Platform belanja online modern dengan fitur personalisasi produk dan sistem pembayaran terintegrasi.',
                image: '/hero.png',
              },
              {
                title: 'Aplikasi Manajemen Inventaris',
                description: 'Sistem pengelolaan stok dan logistik real-time untuk perusahaan distribusi skala nasional.',
                image: '/hero.png',
              },
              {
                title: 'Platform E-Learning Interaktif',
                description: 'Sistem pembelajaran daring yang memudahkan institusi pendidikan mengelola kelas dan materi secara digital.',
                image: '/mobile-service.webp',
              },
              
            ].map((project, i) => (
              <div
                key={i}
                className="rounded-3xl border border-primary shadow-2xl  overflow-hidden cursor-pointer h-96 flex flex-col justify-end hover:shadow-2xl transition-all duration-500 group relative"
                style={{
                  backgroundImage: `url(${project.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                {/* Image Blur Overlay - becomes clearer on hover */}
                <div className="absolute inset-0 backdrop-blur-xs group-hover:backdrop-blur-none rounded-3xl transition-all duration-300"></div>

                {/* Semi-transparent dark overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent pointer-events-none rounded-3xl"></div>

                {/* Content */}
                <div className="relative z-10 p-8 flex flex-col justify-end">
                  {/* Title & Description */}
                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="text-gray-100 text-sm leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Detail Link with Hover Animation */}
                  <div className="w-full mt-6 relative h-6 flex items-center  overflow-hidden">
                    {/* Hover Text with Underline */}
                    <span className="absolute text-white font-semibold transition-all duration-300 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 relative">
                      Lihat detail
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View More Button */}
          <div className="flex justify-center">
            <button className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-primary transition duration-300">
              Lihat Selengkapnya
            </button>
          </div>
        </div>
      </section>

      <section className="w-full py-20 px-4 md:px-8 bg-white relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-stretch gap-8 lg:gap-6">
            {/* Left Panel */}
            <div className="w-full lg:w-[360px] shrink-0 flex flex-col justify-between bg-gray-100 rounded-3xl p-8">
              <div>
                <span className="block w-24 h-0.5 bg-gray-800 mb-6" />
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Berita</h2>
                <p className="text-gray-700 text-lg leading-relaxed max-w-xs">
                  Simak lebih lengkap terkait aktivitas Kami
                </p>
              </div>

              <div className="flex items-center justify-between mt-10">
                <Link href="/blog" className="text-primary font-medium hover:text-primary-dark transition-colors duration-300">
                  Selengkapnya
                </Link>
                <div className="flex items-center gap-3">
                  <button className="w-12 h-12 rounded-xl bg-white border border-gray-200 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300">
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button className="w-12 h-12 rounded-xl bg-white border border-gray-200 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300">
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Cards */}
            <div className="flex-1 overflow-x-auto pb-2 h-full">
              <div className="flex gap-6 min-w-max h-full">
                {blogs.map((blog) => (
                  <Link key={blog.slug} href={`/blog/${blog.slug}`}>
                    <article
                      className="w-[320px] h-full bg-white rounded-3xl overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow duration-300 cursor-pointer flex flex-col"
                    >
                      <div className="h-48 w-full overflow-hidden shrink-0">
                        <img
                          src={blog.image}
                          alt={blog.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-6 flex flex-col flex-grow">
                        <p className="text-sm text-gray-600 mb-4">{dateFormatter.format(new Date(blog.date))}</p>
                        <h3 className="text-3xl font-bold text-gray-900 leading-tight mb-4">
                          {blog.title}
                        </h3>
                        <p className="text-gray-700 leading-relaxed text-lg flex-grow">{blog.description}</p>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-20 px-4 md:px-8 bg-white relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Left Content */}
            <div className="flex flex-col justify-center space-y-6">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                  Pertanyaan Paling Populer
                </h2>
                <p className="text-gray-600 leading-relaxed mb-8">
                  Tidak Menemukan Jawaban? Anda dapat bertanya dengan customer service kami disini
                </p>
                <button className="bg-primary hover:bg-primary-dark text-white font-bold py-3 px-8 rounded-lg transition duration-300">
                  Hubungi Kami
                </button>
              </div>
            </div>

            {/* Right Content - Accordion */}
            <div>
              <Accordion className="space-y-3">
                <AccordionItem value="item-1">
                  <AccordionTrigger className="bg-gray-50 hover:bg-gray-100 px-6 py-4 rounded-lg font-semibold text-gray-900 transition-all duration-300">
                    Apa itu C&B Developer dan apa layanan yang ditawarkan?
                  </AccordionTrigger>
                  <AccordionContent className="px-6 py-4 text-gray-600 bg-gray-50 rounded-lg">
                    C&B Developer adalah creative IT agency yang menyediakan solusi digital lengkap termasuk website development, mobile app development, dan digital business solutions.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-2">
                  <AccordionTrigger className="bg-gray-50 hover:bg-gray-100 px-6 py-4 rounded-lg font-semibold text-gray-900 transition-all duration-300">
                    Berapa lama durasi pengerjaan project?
                  </AccordionTrigger>
                  <AccordionContent className="px-6 py-4 text-gray-600 bg-gray-50 rounded-lg">
                    Durasi pengerjaan project bergantung pada kompleksitas dan scope project. Biasanya berkisar antara 2-6 bulan untuk project skala menengah.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-3">
                  <AccordionTrigger className="bg-gray-50 hover:bg-gray-100 px-6 py-4 rounded-lg font-semibold text-gray-900 transition-all duration-300">
                    Apakah ada proses konsultasi gratis?
                  </AccordionTrigger>
                  <AccordionContent className="px-6 py-4 text-gray-600 bg-gray-50 rounded-lg">
                    Ya, kami menyediakan sesi konsultasi gratis untuk memahami kebutuhan dan goals bisnis Anda sebelum membuat proposal project.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-4">
                  <AccordionTrigger className="bg-gray-50 hover:bg-gray-100 px-6 py-4 rounded-lg font-semibold text-gray-900 transition-all duration-300">
                    Apakah ada support setelah project selesai?
                  </AccordionTrigger>
                  <AccordionContent className="px-6 py-4 text-gray-600 bg-gray-50 rounded-lg">
                    Ya, kami menyediakan maintenance dan support package setelah project selesai untuk memastikan website atau app Anda tetap optimal.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-5">
                  <AccordionTrigger className="bg-gray-50 hover:bg-gray-100 px-6 py-4 rounded-lg font-semibold text-gray-900 transition-all duration-300">
                    Bagaimana cara mencairkan budget project?
                  </AccordionTrigger>
                  <AccordionContent className="px-6 py-4 text-gray-600 bg-gray-50 rounded-lg">
                    Budget project dapat dicairkan secara bertahap sesuai dengan milestone yang telah disepakati bersama. Kami juga menerima berbagai metode pembayaran.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Marquee Section */}
      <section className="w-full py-20 px-4 md:px-8 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Apa Kata Klien Kami
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Dengarkan pengalaman langsung dari klien-klien kami yang telah merasakan perubahan signifikan dalam bisnis mereka.
            </p>
          </div>

          {/* Testimonial Marquee */}
          <div className="relative flex w-full flex-col items-center justify-center overflow-hidden py-8 gap-8">
            {/* First Row - Left to Right */}
            <Marquee>
              <MarqueeFade side="left" className="from-white to-transparent" />
              <MarqueeContent speed={30} pauseOnHover>
                {[
                  {
                    name: 'Ken Masters',
                    username: '@kmasters',
                    body: 'Produktivitas kami meningkat hampir dua kali lipat sejak onboarding. Fitur otomasi menghilangkan tugas repetitif, memungkinkan tim fokus pada pengembangan.',
                  },
                  {
                    name: 'Kira Athrun',
                    username: '@kathrun',
                    body: 'Yang mengejutkan kami adalah seberapa cepat tim beradaptasi. Kurva pembelajaran minimal, dokumentasi sangat baik, dan fitur powerful untuk perusahaan SaaS modern.',
                  },
                  {
                    name: 'Lirael Nassun',
                    username: '@lnassun',
                    body: 'Ini adalah salah satu tools SaaS paling reliable yang telah kami adopsi. UI intuitif, integrasi seamless, dan menghemat banyak jam kerja setiap minggu.',
                  },
                  {
                    name: 'Jessica',
                    username: '@jessica',
                    body: 'Pindah ke platform ini mempermudah workflow kami. Setup effortless, performa langsung meningkat, dan tim ship features lebih cepat.',
                  },
                ].map((review, i) => (
                  <MarqueeItem key={`review-1-${i}`} className="mx-4">
                    <div className="w-80 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border border-gray-200 shadow-md hover:shadow-lg transition-all duration-300">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white font-bold text-lg">
                            {review.name.charAt(0)}
                          </div>
                          <div className="flex flex-col">
                            <p className="text-sm font-bold text-gray-900">{review.name}</p>
                            <p className="text-xs text-gray-500">{review.username}</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-700 leading-relaxed line-clamp-3">
                          "{review.body}"
                        </p>
                      </div>
                    </div>
                  </MarqueeItem>
                ))}
              </MarqueeContent>
              <MarqueeFade side="right" className="from-white to-transparent" />
            </Marquee>

            {/* Second Row - Right to Left */}
            <Marquee>
              <MarqueeFade side="left" className="from-white to-transparent" />
              <MarqueeContent speed={30} pauseOnHover>
                {[
                  {
                    name: 'Jenny',
                    username: '@jenny',
                    body: 'Kami evaluasi banyak solusi, tapi platform ini langsung menonjol. Cepat, skalabel, dan dirancang dengan sangat baik untuk tim yang berkembang.',
                  },
                  {
                    name: 'Alex Rivera',
                    username: '@alexrivera',
                    body: 'Proses onboarding sangat lancar. Tim kami langsung produktif dari hari pertama. Tim support juga sangat responsif dan membantu.',
                  },
                  {
                    name: 'Maria Santos',
                    username: '@mariasantos',
                    body: 'ROI yang kami dapatkan jauh melebihi ekspektasi. Ini adalah investasi terbaik untuk infrastruktur teknologi perusahaan kami.',
                  },
                  {
                    name: 'David Park',
                    username: '@davidpark',
                    body: 'Tidak ada kurva pembelajaran yang rumit. Dashboard-nya intuitif dan dokumentasi lengkap membuat semuanya sangat mudah.',
                  },
                ].map((review, i) => (
                  <MarqueeItem key={`review-2-${i}`} className="mx-4">
                    <div className="w-80 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border border-gray-200 shadow-md hover:shadow-lg transition-all duration-300">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-light to-primary flex items-center justify-center text-white font-bold text-lg">
                            {review.name.charAt(0)}
                          </div>
                          <div className="flex flex-col">
                            <p className="text-sm font-bold text-gray-900">{review.name}</p>
                            <p className="text-xs text-gray-500">{review.username}</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-700 leading-relaxed line-clamp-3">
                          "{review.body}"
                        </p>
                      </div>
                    </div>
                  </MarqueeItem>
                ))}
              </MarqueeContent>
              <MarqueeFade side="right" className="from-white to-transparent" />
            </Marquee>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="w-full py-20 px-4 md:px-8 bg-primary-light ">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-100 mb-4">
              Siap Mengembangkan Bisnis Anda?
            </h2>
            <p className="text-lg text-gray-50">
              Hubungi kami sekarang dan dapatkan konsultasi gratis untuk solusi digital terbaik
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/6287899235711"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors duration-300 text-center"
            >
              Konsultasi Gratis
            </a>
          </div>
        </div>
      </section>

      
    </div>
  );
}
