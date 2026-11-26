import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const DEFAULT_DESCRIPTION =
  'Established in 2023, Edaura connects students and working professionals with education opportunities and practical support through three dedicated brands.'

function upsertMeta(attribute, key, content) {
  if (!content) return
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function upsertLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}

export default function SEO({ title, description = DEFAULT_DESCRIPTION, image = '/images/hero/og-edaura.jpg' }) {
  const { pathname } = useLocation()

  useEffect(() => {
    const fullTitle = title
      ? `${title} | Edaura International`
      : 'Edaura International — Global education. Flexible futures.'
    const url = `${window.location.origin}${pathname}`
    const absoluteImage = new URL(image, window.location.origin).href

    document.title = fullTitle
    upsertMeta('name', 'description', description)
    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:image', absoluteImage)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:type', 'website')
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', fullTitle)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', absoluteImage)
    upsertLink('canonical', url)
  }, [title, description, image, pathname])

  return null
}
