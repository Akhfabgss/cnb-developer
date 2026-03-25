'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, ExternalLink, Play } from 'lucide-react'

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

function parseInlineMarkdown(text: string) {
  // Handle inline code first
  let result = text.split(/(`[^`]+`)/g).map((segment, i) => {
    if (segment.startsWith('`') && segment.endsWith('`')) {
      return (
        <code key={i} className="bg-gray-100 px-2 py-1 rounded text-sm text-gray-800">
          {segment.slice(1, -1)}
        </code>
      )
    }
    return segment
  })

  // Handle bold and italic
  result = result.map((segment, i) => {
    if (typeof segment !== 'string') return segment

    const parts = []
    let lastIndex = 0
    const boldRegex = /\*\*(.+?)\*\*/g
    const italicRegex = /\*(.+?)\*/g

    // First handle bold (takes precedence)
    let match
    const boldMatches = []
    while ((match = boldRegex.exec(segment)) !== null) {
      boldMatches.push({ start: match.index, end: match.index + match[0].length, content: match[1], type: 'bold' })
    }

    // Then handle italic, but skip if it's inside bold
    let fullText = segment
    for (const boldMatch of boldMatches) {
      fullText = fullText.substring(0, boldMatch.start) + 'BOLD_PLACEHOLDER' + fullText.substring(boldMatch.end)
    }

    let tempIndex = 0
    let textParts = []
    let prevIndex = 0

    for (const match of boldMatches) {
      if (match.start > prevIndex) {
        textParts.push(segment.substring(prevIndex, match.start))
      }
      textParts.push(<strong key={`bold-${i}-${match.start}`} className="font-bold">{match.content}</strong>)
      prevIndex = match.end
    }
    if (prevIndex < segment.length) {
      textParts.push(segment.substring(prevIndex))
    }

    return <span key={i}>{textParts.length > 0 ? textParts : segment}</span>
  })

  return result
}

function MarkdownRenderer({ content }: { content: string }) {
  const lines = content.split('\n')
  const elements = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    const trimmedLine = line.trim()

    // Skip empty lines but track them
    if (!trimmedLine) {
      i++
      continue
    }

    // Headings with #
    if (trimmedLine.startsWith('## ')) {
      elements.push(
        <h2 key={`h2-${i}`} className="text-2xl md:text-3xl font-bold text-gray-900 mt-8 mb-4">
          {parseInlineMarkdown(trimmedLine.substring(3))}
        </h2>
      )
    } else if (trimmedLine.startsWith('### ')) {
      elements.push(
        <h3 key={`h3-${i}`} className="text-xl md:text-2xl font-bold text-gray-900 mt-6 mb-3">
          {parseInlineMarkdown(trimmedLine.substring(4))}
        </h3>
      )
    }
    // Numbered lists
    else if (/^\d+\.\s/.test(trimmedLine)) {
      const listItems = []
      while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
        const itemText = lines[i].trim().replace(/^\d+\.\s/, '')
        listItems.push(
          <li key={`li-${i}`} className="text-gray-700">
            {parseInlineMarkdown(itemText)}
          </li>
        )
        i++
      }
      elements.push(
        <ol key={`list-${i}`} className="list-decimal list-inside text-gray-700 space-y-2 mb-4">
          {listItems}
        </ol>
      )
      i--
    }
    // Bullet lists
    else if (trimmedLine.startsWith('* ')) {
      const listItems = []
      while (i < lines.length && lines[i].trim().startsWith('* ')) {
        const itemText = lines[i].trim().substring(2)
        listItems.push(
          <li key={`li-${i}`} className="text-gray-700">
            {parseInlineMarkdown(itemText)}
          </li>
        )
        i++
      }
      elements.push(
        <ul key={`list-${i}`} className="list-disc list-inside text-gray-700 space-y-2 mb-4">
          {listItems}
        </ul>
      )
      i--
    }
    // Blockquote
    else if (trimmedLine.startsWith('> ')) {
      elements.push(
        <blockquote key={`quote-${i}`} className="border-l-4 border-primary pl-4 py-2 italic text-gray-700 bg-primary/5 my-4">
          {parseInlineMarkdown(trimmedLine.substring(2))}
        </blockquote>
      )
    }
    // Section headers (bold text on its own line)
    else if (trimmedLine.startsWith('**') && trimmedLine.endsWith('**') && trimmedLine.length < 100) {
      elements.push(
        <h3 key={`bold-header-${i}`} className="text-xl font-bold text-gray-900 mt-6 mb-3">
          {parseInlineMarkdown(trimmedLine)}
        </h3>
      )
    }
    // Regular paragraphs
    else if (trimmedLine) {
      // Collect multiple lines into a paragraph
      let paragraph = trimmedLine
      i++
      while (i < lines.length && lines[i].trim() && !lines[i].match(/^[#*\->]|^\d+\./) && !lines[i].trim().startsWith('**')) {
        paragraph += ' ' + lines[i].trim()
        i++
      }
      i-- // Back up one since we'll increment at the end of the loop

      elements.push(
        <p key={`p-${i}`} className="text-gray-700 leading-relaxed mb-4">
          {parseInlineMarkdown(paragraph)}
        </p>
      )
    }

    i++
  }

  return <>{elements}</>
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
      {/* Header */}
      <section className="w-full pt-8 md:pt-12 px-4 md:px-8 mx-auto bg-white">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/portofolio"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-dark transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Portfolio
          </Link>
        </div>
      </section>

      {/* Thumbnail */}
      {frontMatter.thumbnail && (
        <section className="w-full px-4 md:px-8 mx-auto bg-white">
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
                <span className="text-sm text-gray-600">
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
          <div className="prose max-w-none">
            <MarkdownRenderer content={content} />
          </div>
        </div>
      </section>
    </div>
  )
}
