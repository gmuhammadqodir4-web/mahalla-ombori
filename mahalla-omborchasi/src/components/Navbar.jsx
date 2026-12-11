import { Link, NavLink } from 'react-router-dom'

const headerLabels = {
  uz: { home: 'Bosh sahifa', products: 'Mahsulotlar', about: 'Biz haqimizda', store: 'Magazin', bookings: 'Bronlar', add: 'Uskuna qo‘shish', profile: 'Profil' },
  ru: { home: 'Главная', products: 'Товары', about: 'О нас', store: 'Магазин', bookings: 'Бронирования', add: 'Добавить инструмент', profile: 'Профиль' },
  en: { home: 'Home', products: 'Products', about: 'About us', store: 'Store', bookings: 'Bookings', add: 'Add tool', profile: 'Profile' },
}

export default function Navbar({
  bookingCount,
  onBookingsClick,
  onAddClick,
  theme,
  onThemeChange,
  language,
  onLanguageChange,
}) {
  const labels = headerLabels[language]

  return (
    <header className="navbar">
      <Link
        className="brand"
        to="/"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Mahalla Ombori bosh sahifa"
      >
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 19.5v-9Z"/><path d="M9 21v-7h6v7"/></svg>
        </span>
        <span>Mahalla <strong>Ombori</strong></span>
      </Link>
      <nav className="nav-actions" aria-label="Asosiy amallar">
        <div className="nav-links">
          <NavLink to="/" end onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>{labels.home}</NavLink>
          <NavLink to="/products" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>{labels.products}</NavLink>
          <NavLink to="/about" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>{labels.about}</NavLink>
          <NavLink to="/store" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>{labels.store}</NavLink>
        </div>
        <button className="nav-bookings" type="button" onClick={onBookingsClick}>
          <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>
          <span>{labels.bookings}</span>
          {bookingCount > 0 && <b>{bookingCount}</b>}
        </button>
        <button className="add-button" type="button" onClick={onAddClick}>
          <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>
          {labels.add}
        </button>
        <button
          className="theme-button"
          type="button"
          onClick={onThemeChange}
          aria-label={theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          title={theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        >
          {theme === 'light' ? '☀️' : '🌙'}
        </button>
        <label className="language-select" aria-label="Til">
          <select value={language} onChange={(event) => onLanguageChange(event.target.value)}>
            <option value="uz">🇺🇿 O‘zbek</option>
            <option value="ru">🇷🇺 Русский</option>
            <option value="en">🇬🇧 English</option>
          </select>
        </label>
        <button className="profile-button" type="button" aria-label={labels.profile}>A</button>
      </nav>
    </header>
  )
}
