import type { Metadata } from 'next'

import { NotFoundContent } from './components/not-found-content'

// Server wrapper so the 404 gets its own title; the content needs the requested path from the client
export const metadata: Metadata = { title: 'Page not found' }

const NotFound = () => <NotFoundContent />

export default NotFound
