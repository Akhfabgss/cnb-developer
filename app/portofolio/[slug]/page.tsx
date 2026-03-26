'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, ExternalLink, Play } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'

interface FrontMatter {
  title: string
  date: string
  category: string[]
  stack: string[]
  thumbnail: string
  video_url?: string
  app_url?: string
  repo_url?: string
  featured: boolean
}

interface PortfolioDetail {
  frontMatter: FrontMatter
  content: string
}

// Extract first paragraph as description
function extractDescription(content: string, maxLength: number = 160): string {
  const lines = content.split('\n')
  let description = ''
  
  for (const line of lines) {
    const trimmed = line.trim()
    // Skip markdown syntax
    if (trimmed && !trimmed.startsWith('#') && !trimmed.startsWith('*') && !trimmed.startsWith('>')) {
      description += trimmed + ' '
      if (description.length >= maxLength) {
        return description.substring(0, maxLength).trim() + '...'
      }
    }
  }
  
  return description.trim()
}

function parseFrontMatter(str: string): FrontMatter {
  const data: any = {}
  const lines = str.split('\n')

  for (const line of lines) {
    if (line.includes(':')) {
      const [key, ...valueParts] = line.split(':')
      const trimmedKey = key.trim()
      let value = valueParts.join(':').trim()

      if (value.startsWith('[')) {
        value = value.replace(/[\[\]]/g, '').replace(/"/g, '').replace(/,/g, '|').trim()
        data[trimmedKey] = value.split('|').map((v: string) => v.trim())
      } else if (value.startsWith('"') && value.endsWith('"')) {
        data[trimmedKey] = value.slice(1, -1)
      } else if (value === 'true' || value === 'false') {
        data[trimmedKey] = value === 'true'
      } else {
        data[trimmedKey] = value
      }
    }
  }

  return data as FrontMatter
}

function parseMarkdown(content: string): { frontMatter: FrontMatter; content: string } {
  // Normalize line endings
  const normalizedContent = content.replace(/\r\n/g, '\n')
  
  const frontMatterRegex = /^---\s*\n([\s\S]*?)\n---\s*(?:\n|$)([\s\S]*)$/
  const match = normalizedContent.match(frontMatterRegex)

  if (!match) {
    return { frontMatter: {} as FrontMatter, content: normalizedContent }
  }

  const [, frontMatterStr, markdownContent] = match
  const frontMatter = parseFrontMatter(frontMatterStr)

  return {
    frontMatter,
    content: markdownContent.trim(),
  }
}

export default function PortfolioDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const [portfolio, setPortfolio] = useState<PortfolioDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadPortfolio() {
      try {
        const response = await fetch(`/api/portfolio/${slug}`)
        if (!response.ok) {
          throw new Error('Portfolio not found')
        }
        const data = await response.json()
        const parsed = parseMarkdown(data.content)
        setPortfolio(parsed)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load portfolio')
      } finally {
        setLoading(false)
      }
    }

    loadPortfolio()
  }, [slug])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading portfolio...</p>
        </div>
      </div>
    )
  }

  if (error || !portfolio) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error || 'Portfolio not found'}</p>
          <Link
            href="/portofolio"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-dark transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Portfolio
          </Link>
        </div>
      </div>
    )
  }

  const { frontMatter, content } = portfolio

  return (
    <div className="w-full">
      

      {/* Thumbnail */}
      {frontMatter.thumbnail && (
        <section className="w-full px-4 md:px-8 mx-auto bg-white mt-40">
          <div className="max-w-4xl mx-auto">
            <div className="relative overflow-hidden rounded-2xl bg-gray-100 aspect-video mb-8">
              <Image
                src={frontMatter.thumbnail}
                alt={frontMatter.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </section>
      )}

      {/* Content */}
      <section className="w-full py-12 md:py-16 px-4 md:px-8 mx-auto bg-white">
        <div className="max-w-4xl mx-auto">
          {/* Meta Info */}
          <div className="mb-8 pb-8 border-b border-gray-200">
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              {frontMatter.title}
            </h1>

            <div className="flex flex-wrap gap-4 mb-6">
              {frontMatter.date && (
                <span className="text-sm text-gray-600" suppressHydrationWarning>
                  📅 {new Date(frontMatter.date).toLocaleDateString('id-ID', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
              )}
            </div>

            {/* Stack */}
            {frontMatter.stack && frontMatter.stack.length > 0 && (
              <div className="mb-6">
                <p className="text-sm font-semibold text-gray-700 mb-2">Tech Stack:</p>
                <div className="flex flex-wrap gap-2">
                  {frontMatter.stack.map((tech: string) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Category */}
            {frontMatter.category && frontMatter.category.length > 0 && (
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-2">Category:</p>
                <div className="flex flex-wrap gap-2">
                  {frontMatter.category.map((cat: string) => (
                    <span
                      key={cat}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-12">
            {frontMatter.app_url && (
              <a
                href={frontMatter.app_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors font-medium"
              >
                <ExternalLink className="w-4 h-4" />
                Buka Aplikasi
              </a>
            )}
            {frontMatter.repo_url && (
              <a
                href={frontMatter.repo_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors font-medium"
              >
                Repository
              </a>
            )}
            {frontMatter.video_url && (
              <a
                href={frontMatter.video_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors font-medium"
              >
                <Play className="w-4 h-4" />
                Lihat Video
              </a>
            )}
          </div>

          {/* Markdown Content */}
          <div className="prose prose-sm md:prose-base max-w-none prose-headings:text-gray-900 prose-headings:font-bold prose-p:text-gray-700 prose-p:leading-relaxed prose-li:text-gray-700 prose-a:text-primary hover:prose-a:text-primary-dark prose-blockquote:border-primary prose-blockquote:text-gray-700 prose-blockquote:bg-primary/5 prose-code:bg-gray-100 prose-code:text-gray-800 prose-code:px-2 prose-code:py-1 prose-code:rounded prose-code:text-sm prose-table:border-collapse prose-table:w-full prose-td:border prose-td:border-gray-200 prose-td:px-4 prose-td:py-2 prose-th:border prose-th:border-gray-200 prose-th:px-4 prose-th:py-2 prose-th:bg-gray-100 prose-th:font-semibold">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeRaw]}
              components={{
                h1: ({ node, ...props }) => <h1 className="text-4xl font-bold text-gray-900 mt-8 mb-4" {...props} />,
                h2: ({ node, ...props }) => <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4" {...props} />,
                h3: ({ node, ...props }) => <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3" {...props} />,
                p: ({ node, ...props }) => <p className="text-gray-700 leading-relaxed mb-4" {...props} />,
                ul: ({ node, ...props }) => <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4" {...props} />,
                ol: ({ node, ...props }) => <ol className="list-decimal list-inside text-gray-700 space-y-2 mb-4" {...props} />,
                li: ({ node, ...props }) => <li className="text-gray-700" {...props} />,
                blockquote: ({ node, ...props }) => <blockquote className="border-l-4 border-primary pl-4 py-2 italic text-gray-700 bg-primary/5 my-4" {...props} />,
                a: ({ node, ...props }) => <a className="text-primary hover:text-primary-dark underline" target="_blank" rel="noopener noreferrer" {...props} />,
                code: ({ node, className, ...props }) => className ? (
                  <code className="block bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto mb-4 text-sm" {...props} />
                ) : (
                  <code className="bg-gray-100 px-2 py-1 rounded text-sm text-gray-800" {...props} />
                ),
                pre: ({ node, ...props }) => <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto mb-4" {...props} />,
                table: ({ node, ...props }) => <table className="border-collapse w-full my-4 border border-gray-200" {...props} />,
                thead: ({ node, ...props }) => <thead className="bg-gray-100" {...props} />,
                tbody: ({ node, ...props }) => <tbody {...props} />,
                tr: ({ node, ...props }) => <tr className="border border-gray-200" {...props} />,
                td: ({ node, ...props }) => <td className="border border-gray-200 px-4 py-2 text-gray-700" {...props} />,
                th: ({ node, ...props }) => <th className="border border-gray-200 px-4 py-2 bg-gray-100 font-semibold text-gray-900 text-left" {...props} />,
              }}
            >
              {content}
            </ReactMarkdown>
          </div>
        </div>
      </section>
    </div>
  )
}
