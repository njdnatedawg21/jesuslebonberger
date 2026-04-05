import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Jesus le Bon Berger — Grapevine, TX' },
      { name: 'description', content: 'Jesus le Bon Berger — A bilingual (English/French) ministry in Grapevine, TX dedicated to prayer, biblical teachings, and spiritual growth. Ministère bilingue à Grapevine, TX.' },
    ],
    links: [
      { rel: 'icon', href: '/church-logo.png' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
