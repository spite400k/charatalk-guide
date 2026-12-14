import type { Character } from '../data/characters'
import { resolveCharacterAffiliate } from '../lib/affiliate'
import { AffiliateTextLink } from './AffiliateTextLink'

type CharacterCardProps = {
  character: Character
}

export function CharacterCard({ character }: CharacterCardProps) {
  const resolved = resolveCharacterAffiliate(character)

  return (
    <article className="character-item" data-character-id={character.id}>
      <h3>{character.displayName}</h3>
      {character.isPlaceholder ? (
        <p className="placeholder-note">プレースホルダ（公式未確認）</p>
      ) : null}
      <p>{character.blurb}</p>
      {resolved.ready && resolved.url ? (
        <p>
          <AffiliateTextLink
            href={resolved.url}
            placement="characters-list"
            characterId={character.id}
          >
            {character.displayName}
          </AffiliateTextLink>
          <span className="cta-hint">（紹介リンク）</span>
        </p>
      ) : (
        <p className="link-pending">
          <span>リンク準備中</span>
          {' · '}
          <AffiliateTextLink
            href={resolved.hubUrl}
            placement="characters-fallback"
            characterId={character.id}
            className="aff-text-link fallback-link"
          >
            公式一覧へ（フォールバック）
          </AffiliateTextLink>
        </p>
      )}
    </article>
  )
}
