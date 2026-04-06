import { Metadata } from 'next'
import { readFileSync } from 'fs'
import { join } from 'path'

function extractDescription(content: string, maxLength: number = 160): string {
  const lines = content.split('\n')
  let description = ''
  
  for (const line of lines) {
    const trimmed = line.trim()
    if (trimmed && !trimmed.startsWith('#') && !trimmed.startsWith('*') && !trimmed.startsWith('>')) {
      description += trimmed + ' '
      if (description.length >= maxLength) {
        return description.substring(0, maxLength).trim() + '...'
      }
    }
  }
  
  return description.trim()
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  try {
    const { slug } = await params
    const filePath = join(process.cwd(), 'contents/portofolio', `${slug}.md`)
    const content = readFileSync(filePath, 'utf-8')
    
    const frontMatterRegex = /^---\s*\n([\s\S]*?)\n---\s*(?:\n|$)([\s\S]*)$/
    const match = content.match(frontMatterRegex)
    
    if (!match) {
      return {
        title: 'Portfolio | C&B Developer',
        description: 'Portfolio project dari C&B Developer',
      }
    }

    const [, frontMatterStr, markdownContent] = match
    const description = extractDescription(markdownContent)
    
    const titleMatch = frontMatterStr.match(/title:\s*["']?(.*?)["']?$/m)
    const thumbnailMatch = frontMatterStr.match(/thumbnail:\s*["']?(.*?)["']?$/m)
    
    const title = titleMatch ? titleMatch[1].trim() : 'Portfolio | C&B Developer'
    const thumbnail = thumbnailMatch ? thumbnailMatch[1].trim() : '/og-main.png'

    return {
      title: `${title} | C&B Developer`,
      description: description,
      openGraph: {
        title: `${title} - Portofolio C&B Developer`,
        description: description,
        type: 'article',
        images: [
          {
            url: thumbnail || '/og-main.png',
            width: 1200,
            height: 630,
            alt: title,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: `${title} - Portofolio C&B Developer`,
        description: description,
        images: [thumbnail || '/og-main.png'],
      },
    }
  } catch (error) {
    console.error('Error generating metadata:', error)
    return {
      title: 'Portfolio | C&B Developer',
      description: 'Portfolio project dari C&B Developer',
    }
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
