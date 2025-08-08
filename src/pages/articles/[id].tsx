// pages/articles/[id].tsx

import { GetServerSideProps } from 'next'
import { useEffect } from 'react'

type Props = {
  content: string
  tag: string
}

export default function ArticlePage({ content, tag }: Props) {
  useEffect(() => {
    console.log('Loaded page with tag:', tag)
  }, [tag])

  return (
    <div>
      <h1>{content}</h1>
    </div>
  )
}

export const getServerSideProps: GetServerSideProps = async ({ params, res }) => {
  const id = params?.id as string
  const tag = `article-${id}`

  // Simulate a simple in-memory cache (can be file, DB, Redis etc)
  const globalAny = global as any
  globalAny.__CACHE = globalAny.__CACHE || {}
  const cache = globalAny.__CACHE

  if (!cache[tag]) {
    cache[tag] = `Old content for ${tag}`
  }

  // Set the header with the cache tag
  res.setHeader('X-Cache-Tag', tag)

  return {
    props: {
      id,
      content: cache[tag],
      tag,
      timestamp: new Date().toISOString(),
    },
  }
}
