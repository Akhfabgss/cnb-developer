import BlurText from '@/components/ui/blur-text'
import GridPattern from '@/components/ui/grid-pattern'
import { Marquee, MarqueeContent, MarqueeFade, MarqueeItem } from '@/components/ui/marquee'
import { Globe, Smartphone, Briefcase, Settings } from 'lucide-react'

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="w-full pt-20 md:pt-32 px-4 md:px-8 mx-auto bg-white relative overflow-hidden">
        <div className="max-w-[1200px] mx-auto relative z-10">
          {/* Title */}
          <div className="text-center mb-8 md:mb-12">
            <BlurText
              text="Bangun Masa Depan Digital Bisnis Anda Bersama Kodehana"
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
              <button className="bg-primary hover:bg-primary-dark text-white font-bold py-3 px-6 rounded-lg transition duration-300">
                Konsultasi Gratis Sekarang
              </button>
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
                'hero.png',
                'hero.png',
                'hero.png',
                'hero.png',
                'hero.png',
                'hero.png',
                'hero.png',
                'hero.png',
                'hero.png',
                'hero.png',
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
      <section className="w-full py-20 px-4 md:px-8 bg-gray-50  relative">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-start gap-12 ">
            {/* Left Content */}
            <div className="flex flex-col justify-center space-y-6">
              <hr className='border-gray-900 border-2 w-1/2' />
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                  Tentang <span className="text-primary">Kodehana</span>
                </h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
              </div>
            </div>

            {/* Right - Image Carousel */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden h-96  bg-gray-200 group">
                {/* Main Image */}
                <img
                  src="/hero.png"
                  alt="About Kodehana"
                  className="w-full h-full object-cover"
                />

                {/* Image Overlay Cards */}
                <div className="absolute bottom-4 left-4 right-4 flex gap-3 justify-center">
                  <div className="w-20 h-20 rounded-xl bg-white shadow-lg p-2 flex items-center justify-center">
                    <img src="/hero.png" alt="Card 1" className="w-full h-full object-cover rounded" />
                  </div>
                  <div className="w-20 h-20 rounded-xl bg-white shadow-lg p-2 flex items-center justify-center">
                    <img src="/hero.png" alt="Card 2" className="w-full h-full object-cover rounded" />
                  </div>
                  <div className="w-20 h-20 rounded-xl bg-white shadow-lg p-2 flex items-center justify-center">
                    <img src="/hero.png" alt="Card 3" className="w-full h-full object-cover rounded" />
                  </div>
                </div>

                {/* Navigation Arrows */}
                <button className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition opacity-0 group-hover:opacity-100 duration-300">
                  <span className="text-gray-900 font-bold">‹</span>
                </button>
                <button className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition opacity-0 group-hover:opacity-100 duration-300">
                  <span className="text-gray-900 font-bold">›</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services - Bento Grid */}
      <section className="w-full py-20 px-4 md:px-8 bg-gray-50 relative">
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
                backgroundImage: 'url(/hero.png)',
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
                backgroundImage: 'url(/mobile-service.webp)',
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
                backgroundImage: 'url(/hero.png)',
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
                backgroundImage: 'url(/hero.png)',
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
      <section className="w-full py-20 px-4 md:px-8 bg-gray-50 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold tracking-wider mb-4 text-primary">
              PORTFOLIO KAMI
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Proyek-Proyek Terbaru
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'E-Commerce Platform',
                category: 'Web Development',
                color: 'from-[#04376E] via-[#04376E] to-[#04376E]',
              },
              {
                title: 'Mobile Banking App',
                category: 'Mobile App',
                color: 'from-gray-700 to-gray-800',
              },
              {
                title: 'SaaS Dashboard',
                category: 'Web & UI/UX',
                color: 'from-gray-600 to-gray-700',
              },
              {
                title: 'Travel Booking App',
                category: 'Mobile App',
                color: 'from-gray-800 to-gray-900',
              },
            ].map((project, i) => (
              <div
                key={i}
                className={`bg-gradient-to-br ${project.color} rounded-2xl p-12 h-64 flex flex-col justify-between text-white hover:shadow-xl transition-shadow duration-300 cursor-pointer`}
              >
                <div>
                  <p className="text-sm font-semibold opacity-80 mb-2">
                    {project.category}
                  </p>
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-lg">→</span>
                  <span className="text-sm font-semibold">Lihat Detail</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="w-full py-20 px-4 md:px-8 bg-gradient-to-r from-primary to-primary">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center text-white">
            {[
              { number: '100+', label: 'Klien Puas' },
              { number: '200+', label: 'Proyek Selesai' },
              { number: '3+', label: 'Tahun Pengalaman' },
              { number: '50+', label: 'Tim Developer' },
            ].map((stat, i) => (
              <div key={i} className="space-y-2">
                <p className="text-4xl font-bold">{stat.number}</p>
                <p className="text-blue-50">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-20 px-4 md:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Siap Mengembangkan Bisnis Anda?
            </h2>
            <p className="text-lg text-gray-600">
              Hubungi kami sekarang dan dapatkan konsultasi gratis untuk solusi digital terbaik
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors duration-300">
              Konsultasi Gratis
            </button>
            <button className="px-8 py-4 bg-white text-primary font-semibold rounded-lg border-2 border-primary hover:bg-gray-50 transition-colors duration-300">
              Lihat Portfolio
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-12 px-4 md:px-8 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <p className="font-bold text-lg mb-2">Kodehana</p>
              <p className="text-gray-400 text-sm">
                Creative IT Agency untuk solusi digital
              </p>
            </div>
            <div>
              <p className="font-semibold mb-4">Produk</p>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Website</a></li>
                <li><a href="#" className="hover:text-white transition">Aplikasi</a></li>
                <li><a href="#" className="hover:text-white transition">UI Kit</a></li>
              </ul>
            </div>
            <div>
              <p className="font-semibold mb-4">Perusahaan</p>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Tentang</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Kontak</a></li>
              </ul>
            </div>
            <div>
              <p className="font-semibold mb-4">Sosial Media</p>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Instagram</a></li>
                <li><a href="#" className="hover:text-white transition">LinkedIn</a></li>
                <li><a href="#" className="hover:text-white transition">Twitter</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2024 Kodehana. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
