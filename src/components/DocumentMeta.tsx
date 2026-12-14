import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { absoluteUrl, seoForPath, SITE_NAME, SITE_ORIGIN } from '../lib/seoMeta'

function setMetaByName(name: string, content: string) {
  let el = document.querySelector(`meta[name="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute('name', name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setMetaByProperty(property: string, content: string) {
  let el = document.querySelector(`meta[property="${property}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute('property', property)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonical(href: string) {
  let el = document.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/** クライアント遷移時に title / description / OG を同期 */
export function DocumentMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const seo = seoForPath(pathname)
    const url = absoluteUrl(seo.path)
    const image = `${SITE_ORIGIN}${seo.ogImagePath}`
    document.title = seo.title
    setMetaByName('description', seo.description)
    setCanonical(url)
    setMetaByProperty('og:title', seo.title)
    setMetaByProperty('og:description', seo.description)
    setMetaByProperty('og:url', url)
    setMetaByProperty('og:site_name', SITE_NAME)
    setMetaByProperty('og:image', image)
    setMetaByName('twitter:title', seo.title)
    setMetaByName('twitter:description', seo.description)
    setMetaByName('twitter:image', image)
  }, [pathname])

  return null
}
