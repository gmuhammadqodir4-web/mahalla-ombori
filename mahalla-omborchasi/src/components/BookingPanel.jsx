import { translations } from '../data/toolsData'

export default function BookingPanel({ bookings, onClose, onRemove, language }) {
  const t = translations[language]
  const locale = language === 'en' ? 'en-US' : language === 'ru' ? 'ru-RU' : 'uz-UZ'
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <aside className="booking-panel" role="dialog" aria-modal="true" aria-label={t.bookingsTitle}>
        <div className="panel-header">
          <div>
            <p className="section-kicker">{t.bookingsKicker}</p>
            <h2>{t.bookingsTitle}</h2>
          </div>
          <button type="button" className="close-button" onClick={onClose} aria-label={t.close}>×</button>
        </div>
        {bookings.length === 0 ? (
          <div className="bookings-empty">
            <span>🗓️</span>
            <h3>{t.noBookings}</h3>
            <p>{t.selectFromCard}</p>
          </div>
        ) : (
          <div className="booking-list">
            {bookings.map((booking, index) => (
              <article className="booking-item" key={`${booking.id}-${booking.day}-${index}`}>
                <img src={booking.image} alt="" />
                <div>
                  <h3>{booking.name}</h3>
                  <p>{booking.dayName} · {booking.price.toLocaleString(locale)} {t.sum}</p>
                </div>
                <button type="button" onClick={() => onRemove(index)} aria-label={`${booking.name} ${t.cancelBooking}`}>×</button>
              </article>
            ))}
          </div>
        )}
      </aside>
    </div>
  )
}