import { useEffect } from 'react'

const SITE = 'https://www.dijkfijnmetaal.nl'

function setMeta(selector: string, attr: 'content' | 'href', value: string) {
  document.head.querySelector<HTMLElement>(selector)?.setAttribute(attr, value)
}

export function useDocumentMeta(title: string, description: string, path: string) {
  useEffect(() => {
    document.title = title
    setMeta('meta[name="description"]', 'content', description)
    setMeta('link[rel="canonical"]', 'href', `${SITE}${path}`)
    setMeta('meta[property="og:title"]', 'content', title)
    setMeta('meta[property="og:description"]', 'content', description)
    setMeta('meta[property="og:url"]', 'content', `${SITE}${path}`)
  }, [title, description, path])
}
