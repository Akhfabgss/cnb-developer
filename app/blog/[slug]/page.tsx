'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

interface FrontMatter {
  title: string
  date: string
  category: string[]
  description: string
  image: string
  author: string
  featured: boolean
}

interface BlogDetail {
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

  result = result.map((segment, i) => {
    if (typeof segment !== 'string') return segment

    const parts = []
    const boldMatches: any[] = []
    const boldRegex = /\*\*(.+?)\*\*/g
    let match

    while ((match = boldRegex.exec(segment)) !== null) {
      boldMatches.push({ start: match.index, end: match.index + match[0].length, content: match[1], type: 'bold' })
    }

    let tempIndex = 0
    let textParts = []
    let prevIndex = 0

    for (const boldMatch of boldMatches) {
      if (boldMatch.start > prevIndex) {
        textParts.push(segment.substring(prevIndex, boldMatch.start))
      }
      textParts.push(
        <strong key={`bold-${i}-${boldMatch.start}`} className="font-bold">
          {boldMatch.content}
        </strong>
      )
      prevIndex = boldMatch.end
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

    if (!trimmedLine) {
      i++
      continue
    }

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
    } else if (/^\d+\.\s/.test(trimmedLine)) {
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
    } else if (trimmedLine.startsWith('* ')) {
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
    } else if (trimmedLine.startsWith('> ')) {
      elements.push(
        <blockquote key={`quote-${i}`} className="border-l-4 border-primary pl-4 py-2 italic text-gray-700 bg-primary/5 my-4">
          {parseInlineMarkdown(trimmedLine.substring(2))}
        </blockquote>
      )
    } else if (trimmedLine.startsWith('**') && trimmedLine.endsWith('**') && trimmedLine.length < 100) {
      elements.push(
        <h3 key={`bold-header-${i}`} className="text-xl font-bold text-gray-900 mt-6 mb-3">
          {parseInlineMarkdown(trimmedLine)}
        </h3>
      )
    } else if (trimmedLine) {
      let paragraph = trimmedLine
      i++
      while (i < lines.length && lines[i].trim() && !lines[i].match(/^[#*\->]|^\d+\./) && !lines[i].trim().startsWith('**')) {
        paragraph += ' ' + lines[i].trim()
        i++
      }
      i--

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

export default function BlogDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const [blog, setBlog] = useState<BlogDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const dateFormatter = new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })

  useEffect(() => {
    async function loadBlog() {
      try {
        const response = await fetch(`/api/blog/${slug}`)
        if (!response.ok) {
          throw new Error('Blog not found')
        }
        const data = await response.json()
        const parsed = parseMarkdown(data.content)
        setBlog(parsed)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load blog')
      } finally {
        setLoading(false)
      }
    }

    loadBlog()
  }, [slug])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading article...</p>
        </div>
      </div>
    )
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error || 'Blog not found'}</p>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-dark transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
        </div>
      </div>
    )
  }

  const { frontMatter, content } = blog

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="w-full pt-20 md:pt-32 px-4 md:px-8 mx-auto bg-white relative overflow-hidden">
        <div className="max-w-3xl mx-auto">
          {/* Back Button */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-dark transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            {frontMatter.title}
          </h1>

          {/* Meta Information */}
          <div className="flex flex-wrap items-center gap-4 mb-8 text-gray-600">
            <span>{dateFormatter.format(new Date(frontMatter.date))}</span>
            {frontMatter.author && <span>• By {frontMatter.author}</span>}
            <span>•</span>
            <div className="flex gap-2 flex-wrap">
              {frontMatter.category && frontMatter.category.map((cat, idx) => (
                <span key={idx} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                  {cat}
                </span>
              ))}
            </div>
          </div>

          {/* Featured Image */}
          {frontMatter.image && (
            <div className="mt-12 mb-12">
              <img
                src={frontMatter.image}
                alt={frontMatter.title}
                className="w-full h-auto max-h-96 object-cover rounded-2xl"
              />
            </div>
          )}
        </div>
      </section>

      {/* Content Section */}
      <section className="w-full pb-20 px-4 md:px-8 mx-auto bg-white">
        <div className="max-w-3xl mx-auto prose prose-lg">
          <MarkdownRenderer content={content} />
        </div>
      </section>

      {/* Related Articles Section (optional) */}
      <section className="w-full py-20 px-4 md:px-8 mx-auto bg-gray-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">More Articles</h2>
          <p className="text-gray-600 mb-8">Discover more interesting articles on our blog</p>
          <Link
            href="/blog"
            className="inline-block px-8 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors"
          >
            View All Articles
          </Link>
        </div>
      </section>
    </div>
  )
}
