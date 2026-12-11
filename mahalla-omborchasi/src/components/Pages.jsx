import { Link } from 'react-router-dom'
import { translations } from '../data/toolsData'

export function ProductsPage({ tools, language }) {
  const t = translations[language]
  return (
    <section className="content-page">
      <p className="section-kicker">{t.productsPageKicker}</p>
      <h1>{t.popularTools}</h1>
      <div className="info-grid">
        {tools.map((tool) => (
          <Link className="info-card" key={tool.id} to={`/tool/${tool.id}`}>
            <img src={tool.image} alt={t.toolNames?.[tool.id] || tool.name} />
            <div>
              <h2>{t.toolNames?.[tool.id] || tool.name}</h2>
              <p>{tool.description}</p>
              <strong>{tool.price.toLocaleString(language === 'en' ? 'en-US' : language === 'ru' ? 'ru-RU' : 'uz-UZ')} {t.sum}</strong>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export function AboutPage({ language }) {
  const t = translations[language]
  return (
    <section className="content-page">
      <p className="section-kicker">{t.aboutPageKicker}</p>
      <h1>{t.aboutPageTitle}</h1>
      <div className="about-layout">
        <div className="about-card">
          <h2>{t.aboutMissionTitle}</h2>
          <p>{t.aboutMissionText}</p>
        </div>
        <div className="about-card">
          <h2>{t.aboutSimpleTitle}</h2>
          <p>{t.aboutSimpleText}</p>
        </div>
        <div className="about-card">
          <h2>{t.aboutSafeTitle}</h2>
          <p>{t.aboutSafeText}</p>
        </div>
        <div className="about-card">
          <h2>{t.aboutCommunityTitle}</h2>
          <p>{t.aboutCommunityText}</p>
        </div>
        <div className="about-card">
          <h2>{t.aboutRangeTitle}</h2>
          <p>{t.aboutRangeText}</p>
        </div>
        <div className="about-card">
          <h2>{t.aboutSupportTitle}</h2>
          <p>{t.aboutSupportText}</p>
        </div>
      </div>
    </section>
  )
}

export function StorePage({ language }) {
  const t = translations[language]
  return (
    <section className="content-page">
      <p className="section-kicker">{t.storePageKicker}</p>
      <h1>{t.storePageTitle}</h1>
      <div className="store-layout">
        <div className="store-card">
          <h2>{t.storeAddressTitle}</h2>
          <p>{t.storeAddress}</p>
        </div>
        <div className="store-card">
          <h2>{t.storeWorkTitle}</h2>
          <p>{t.storeWorkHours}</p>
        </div>
        <div className="store-card">
          <h2>{t.storeContactTitle}</h2>
          <p>+998 90 123 45 67</p>
        </div>
        <div className="store-card">
          <h2>{t.storeServicesTitle}</h2>
          <p>{t.storeServicesText}</p>
        </div>
        <div className="store-card">
          <h2>{t.storePaymentTitle}</h2>
          <p>{t.storePaymentText}</p>
        </div>
        <div className="store-card">
          <h2>{t.storeTransportTitle}</h2>
          <p>{t.storeTransportText}</p>
        </div>
      </div>
    </section>
  )
}
