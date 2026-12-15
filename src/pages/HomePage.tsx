import { Link } from 'react-router-dom'
import { CharacterCard } from '../components/CharacterCard'
import { characters } from '../data/characters'
import {
  aboutServiceBody,
  aboutSiteBody,
  affiliateDisclosureShort,
  brandName,
  heroBubbleLeft,
  heroBubbleRight,
  heroLead,
} from '../lib/copy'

export function HomePage() {
  return (
    <main>
      <section id="top" className="hero" aria-labelledby="hero-brand">
        <div className="hero-visual">
          <picture>
            <source srcSet="/hero-notebook.webp" type="image/webp" />
            <img
              src="/hero-notebook.jpg"
              alt=""
              width={1600}
              height={900}
              decoding="async"
              fetchPriority="high"
            />
          </picture>
        </div>
        <ul className="hero-bubbles" aria-label="キャラからのひとこと">
          <li className="hero-bubble hero-bubble--left">{heroBubbleLeft}</li>
          <li className="hero-bubble hero-bubble--right">{heroBubbleRight}</li>
        </ul>
        <div className="hero-inner">
          <p className="hero-kicker">非公式ガイド</p>
          <h1 id="hero-brand">{brandName}</h1>
          <p className="hero-lead">{heroLead}</p>
          <div className="hero-cta">
            <a className="btn primary" href="#characters">
              キャラ一例を見る
            </a>
            <Link className="btn ghost" to="/diagnosis">
              雰囲気診断へ
            </Link>
          </div>
          <p className="hero-disclosure">{affiliateDisclosureShort}</p>
        </div>
      </section>

      <section className="section toc" aria-labelledby="toc-heading">
        <h2 id="toc-heading">このページで分かること</h2>
        <ol>
          <li>
            <a href="#about-service">サービスのおおまかな位置づけ</a>
          </li>
          <li>
            <a href="#characters">キャラ一例の見方（紹介リンク）</a>
          </li>
          <li>
            <a href="#about">非公式である旨とアフィリエイト開示</a>
          </li>
        </ol>
      </section>

      <section
        id="about-service"
        className="section"
        aria-labelledby="about-service-heading"
      >
        <h2 id="about-service-heading">DMM キャラトークとは</h2>
        {aboutServiceBody.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </section>

      <section
        id="characters"
        className="section"
        aria-labelledby="characters-heading"
      >
        <h2 id="characters-heading">キャラ一例</h2>
        <p>
          主 CTA
          はキャラ名のテキストリンクです。未発行のときは「リンク準備中」と公式フォールバックを表示します。
        </p>
        <div className="character-list">
          {characters.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      </section>

      <section id="about" className="section" aria-labelledby="about-heading">
        <h2 id="about-heading">このサイトについて</h2>
        {aboutSiteBody.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </section>
    </main>
  )
}
