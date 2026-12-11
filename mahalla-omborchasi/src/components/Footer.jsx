import { translations } from '../data/toolsData'

export default function Footer({ language }) {
  const t = translations[language]
  const location = language === 'ru'
    ? 'Ташкентская область, улица Нурафшон 12'
    : language === 'en'
      ? 'Tashkent region, Nurafshon Street 12'
      : 'Toshkent viloyati, Nurafshon ko‘chasi 12'
  return (
    <footer className="footer">
      <a className="brand footer-brand" href="#">
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 19.5v-9Z"/><path d="M9 21v-7h6v7"/></svg>
        </span>
        <span>Mahalla <strong>Ombori</strong></span>
      </a>
      <p>{t.footerText}</p>
      <address className="footer-location">📍 {location}</address>
      <span>© 2026 Mahalla Ombori</span>
    </footer>
  )
}