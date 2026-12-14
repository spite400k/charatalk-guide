import type { ReactNode } from 'react'

type AffiliateTextLinkProps = {
  href: string
  children: ReactNode
  className?: string
  placement: string
  characterId?: string
}

/** アフィ／入り口の外部CTA。計測は MVP では未接続。 */
export function AffiliateTextLink({
  href,
  children,
  className = 'aff-text-link',
  placement,
  characterId,
}: AffiliateTextLinkProps) {
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="nofollow noopener noreferrer"
      data-affiliate="true"
      data-affiliate-placement={placement}
      data-character-id={characterId}
    >
      {children}
    </a>
  )
}
