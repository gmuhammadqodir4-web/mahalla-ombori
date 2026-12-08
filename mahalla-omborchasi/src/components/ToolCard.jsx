import { useState } from 'react'
import { translations } from '../data/toolsData'

export default function ToolCard({ tool, onBook, onViewBookings, language }) {
  const t = translations[language]
  const dayNames = language === 'ru'
    ? ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб']
    : language === 'en'
      ? ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
      : ['Yak', 'Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sha']
  const [imageFailed, setImageFailed] = useState(false)
  const [selectedDay, setSelectedDay] = useState(null)

  function handleBook() {
    if (selectedDay === null) return
    onBook(tool, selectedDay)
    setSelectedDay(null)
  }

  return (
    <article className="tool-card">
      <div className="tool-image-wrap">
        {tool.image && !imageFailed ? (
          <img
            src={tool.image}
            alt={tool.name}
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="image-fallback"><span>{tool.name.charAt(0)}</span></div>
        )}
        <span className="distance-badge">
          <svg viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>
          {tool.distance}
        </span>
      </div>
      <div className="tool-card-body">
        <div className="tool-title-row">
          <h3>{tool.name}</h3>
          <div className="rating"><span>★</span> {tool.rating} <small>({tool.reviews})</small></div>
        </div>
        <p className="owner">{t.owner} <strong>{tool.owner}</strong></p>
        <p className="tool-description">{tool.description}</p>
        <div className="days-row" aria-label={t.freeDaysAria}>
          {dayNames.map((day, index) => {
            const available = tool.available.includes(index)
            return (
              <button
                type="button"
                key={day}
                disabled={!available}
                className={`${available ? 'day available' : 'day'} ${selectedDay === index ? 'selected' : ''}`}
                onClick={() => setSelectedDay(index)}
                title={available ? `${day} ${t.dayFree}` : `${day} ${t.dayBusy}`}
              >
                <span>{day}</span>
                <i>{available ? t.free : t.busy}</i>
              </button>
            )
          })}
        </div>
        <div className="card-footer">
          <div className="price"><strong>{tool.price.toLocaleString(language === 'en' ? 'en-US' : language === 'ru' ? 'ru-RU' : 'uz-UZ')}</strong><span> {t.perDay}</span></div>
          {selectedDay !== null ? (
            <button className="book-button" type="button" onClick={handleBook} onDoubleClick={onViewBookings}>
              {t.book}
            </button>
          ) : (
            <button className="book-button muted" type="button" onClick={() => setSelectedDay(tool.available[0] ?? 0)}>
              {t.selectDay}
            </button>
          )}
        </div>
      </div>
    </article>
  )
}