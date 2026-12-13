import type { MetadataRoute } from 'next'

// Every drill link starts a run on GET, so crawlers must not follow them.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', disallow: ['/*/drill', '/api/'] } }
}
