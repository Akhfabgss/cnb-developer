import { readFileSync, readdirSync } from 'fs'
import { join } from 'path'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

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

export default async function BlogPage() {
  const blogs = await getBlogs()

  const dateFormatter = new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })


  return (
    <div className="w-full">
      <section className="w-full pt-20 md:pt-32 px-4 md:px-8 mx-auto bg-linear-to-b from-white to-gray-50 relative overflow-hidden min-h-96 flex flex-col justify-center">
        <div className="max-w-6xl mx-auto text-center mb-16 mt-16 md:mt-0">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-primary">Blog</span> Kami
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Berita terbaru, tips, dan wawasan seputar dunia teknologi, desain, dan pengembangan web. Temukan inspirasi dan informasi menarik di sini.
          </p>
        </div>
      </section>

      <section className="w-full py-20 md:py-32 px-4 md:px-8 mx-auto bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <Link
                key={blog.id}
                href={`/blog/${blog.slug}`}
                className="group cursor-pointer"
              >
                <article className="h-full flex flex-col space-y-3 border border-gray-200 rounded-2xl p-4 hover:shadow-lg hover:border-primary transition-all duration-300">
                  {/* Image Container */}
                  <div className="relative overflow-hidden rounded-lg bg-gray-100 aspect-video transition-transform duration-300 hover:scale-105">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors mb-2">
                      {blog.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                      {blog.description}
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                      <span>{dateFormatter.format(new Date(blog.date))}</span>
                      {blog.author && <span>• {blog.author}</span>}
                    </div>
                    <div className="flex items-center gap-2 text-primary font-semibold text-sm group-hover:translate-x-1 transition-transform">
                      Baca Selengkapnya
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}