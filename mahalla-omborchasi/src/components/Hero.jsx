import { translations } from '../data/toolsData'

export default function Hero({ search, onSearchChange, language }) {
  const t = translations[language]
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">{t.heroEyebrow}</p>
        <h1>{t.heroTitle1},<br /><span>{t.heroTitle2}</span></h1>
        <p className="hero-description">{t.heroDescription}</p>
        <label className="search-box">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>
          <input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchAria}
          />
          <button type="button" onClick={() => document.getElementById('tools')?.scrollIntoView({ behavior: 'smooth' })}>{t.searchButton}</button>
        </label>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="hero-circle">
          <svg className="tool-illustration" viewBox="0 0 320 320">
            <path className="drill-body" d="M100 96h121a30 30 0 0 1 30 30v15a30 30 0 0 1-30 30H137l-21 49H89l14-49H80a25 25 0 0 1-25-25v-25a25 25 0 0 1 25-25h20Z"/>
            <path className="drill-dark" d="M137 171h47l-8 45h-22l-17-45Z"/>
            <path className="drill-accent" d="M250 137h37v28h-37z"/>
            <path className="drill-chuck" d="M286 130h20v42h-20z"/>
            <path className="drill-dark" d="M306 136h37v30h-37z"/>
            <circle cx="192" cy="133" r="10" className="drill-button"/>
            <path className="drill-highlight" d="M98 110h105a18 18 0 0 1 18 18H98Z"/>
          </svg>
          <span className="float-chip chip-one">{t.fastSearch}</span>
          <span className="float-chip chip-two">4.9 <b>★</b></span>
          <span className="float-chip chip-three"><b>350 m</b><small> {t.nearby}</small></span>
        </div>
      </div>
    </section>
  )
}