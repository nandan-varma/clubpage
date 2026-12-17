import matter from 'gray-matter'

// Events are inlined at build time so the Worker never needs filesystem access.
const eventFiles = import.meta.glob('../events/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

const events = Object.entries(eventFiles).map(([file, source]) => {
  const slug = file.split('/').pop()!.replace(/\.md$/, '')
  const { data, content } = matter(source)
  return { slug, data, content }
})

export function getPostSlugs() {
  return events.map((post) => `${post.slug}.md`)
}

export function getPostBySlug(slug: string, fields: string[] = []) {
  const realSlug = slug.replace(/\.md$/, '')
  const post = events.find((entry) => entry.slug === realSlug)
  if (!post) return {}

  type Items = {
    [key: string]: any
  }

  const items: Items = {}

  fields.forEach((field) => {
    if (field === 'slug') {
      items[field] = realSlug
    }
    if (field === 'content') {
      items[field] = post.content
    }

    if (typeof post.data[field] !== 'undefined') {
      items[field] = post.data[field]
    }
  })

  return items
}

export function getAllPosts(fields: string[] = []) {
  return events
    .map((post) => getPostBySlug(post.slug, fields))
    .sort((post1, post2) => (post1.date > post2.date ? -1 : 1))
}
