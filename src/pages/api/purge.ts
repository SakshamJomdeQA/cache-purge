// pages/api/purge.ts

import type { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).end('Method Not Allowed')
  }

  const { tag } = req.body
  if (!tag) {
    return res.status(400).json({ error: 'Missing tag' })
  }

  const globalAny = global as any
  globalAny.__CACHE = globalAny.__CACHE || {}

  if (!globalAny.__CACHE[tag]) {
    return res.status(404).json({ error: 'Tag not found in cache' })
  }

  globalAny.__CACHE[tag] = `New content for ${tag} (after purge)`
  return res.status(200).json({ message: `Purged content for ${tag}` })
}
