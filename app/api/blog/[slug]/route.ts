import { readFileSync } from 'fs'
import { join } from 'path'
import { NextResponse } from 'next/server'
import { readdirSync } from 'fs'

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params

    // Read the markdown file
    const markdownPath = join(process.cwd(), 'contents', 'blog', `${slug}.md`)
    const content = readFileSync(markdownPath, 'utf-8')

    return NextResponse.json({ content })
  } catch (error) {
    console.error('Error reading blog:', error)
    return NextResponse.json(
      { error: 'Blog not found' },
      { status: 404 }
    )
  }
}
