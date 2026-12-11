import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { translations } from '../data/toolsData'

export default function ToolDetails({ tools, onBook, language }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const t = translations[language]
  const tool = tools.find((item) => item.id === Number(id))
  const [imageFailed, setImageFailed] = useState(false)
  const [selectedDate, setSelectedDate] = useState(null)

  if (!tool) {
    return (
      <section className="detail-page empty-state">
        <h2>{t.notFound}</h2>
        <Link className="detail-back-link" to="/">{t.tryAgain}</Link>
      </section>
    )
  }

  const dayNames = language === 'ru'
    ? ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб']
    : language === 'en'
      ? ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
      : ['Yak', 'Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sha']

  const detailDates = Array.from({ length: 14 }, (_, offset) => {
    const date = new Date()
    date.setHours(12, 0, 0, 0)
    date.setDate(date.getDate() + offset)
    return {
      dayIndex: date.getDay(),
      date,
      label: date.toLocaleDateString(
        language === 'en' ? 'en-US' : language === 'ru' ? 'ru-RU' : 'uz-UZ',
        { day: '2-digit', month: 'long', year: 'numeric' },
      ),
    }
  })

  const localizedName = t.toolNames?.[tool.id] || tool.name
  const categoryNames = {
    construction: t.construction,
    garden: t.garden,
    cleaning: t.cleaning,
    event: t.event,
    electrical: t.electrical,
  }

  function handleBook() {
    if (!selectedDate) return
    onBook(tool, selectedDate.dayIndex, selectedDate.label)
    navigate('/bookings')
  }

  return (
    <section className="detail-page">
      <Link className="detail-back-link" to="/">← {t.popularTools}</Link>
      <div className="detail-layout">
        <div className="detail-product">
          <div className="detail-page-image">
            {tool.image && !imageFailed ? (
              <img src={tool.image} alt={localizedName} onError={() => setImageFailed(true)} />
            ) : (
              <div className="image-fallback"><span>{localizedName.charAt(0)}</span></div>
            )}
          </div>
          <div className="detail-grid">
            <p><span>{t.category}</span><strong>{categoryNames[tool.category]}</strong></p>
            <p><span>{t.owner}</span><strong>{tool.owner}</strong></p>
            <p><span>{t.dailyPrice}</span><strong>{tool.price.toLocaleString(language === 'en' ? 'en-US' : language === 'ru' ? 'ru-RU' : 'uz-UZ')} {t.sum}</strong></p>
            <p><span>{t.ratingLabel}</span><strong>★ {tool.rating} ({tool.reviews})</strong></p>
          </div>
          <div className="detail-description">
            <span>{t.descriptionLabel}</span>
            <p>{tool.description}</p>
          </div>
        </div>
        <aside className="detail-booking">
          <p className="section-kicker">{t.detailsKicker}</p>
          <h1>{localizedName}</h1>
          <div className="detail-date-grid">
            {detailDates.map((item) => (
              <button
                type="button"
                key={item.date.toISOString()}
                disabled={!tool.available.includes(item.dayIndex)}
                className={`${tool.available.includes(item.dayIndex) ? 'free' : 'busy'} ${selectedDate?.date.toDateString() === item.date.toDateString() ? 'selected' : ''}`}
                onClick={() => setSelectedDate(item)}
              >
                <strong>{dayNames[item.dayIndex]}</strong>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
          <button type="button" className="detail-book-button" disabled={!selectedDate} onClick={handleBook}>
            {t.book}
          </button>
        </aside>
      </div>
    </section>
  )
}
