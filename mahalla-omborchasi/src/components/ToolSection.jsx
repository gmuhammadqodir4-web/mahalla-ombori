import ToolCard from './ToolCard'
import { translations } from '../data/toolsData'

export default function ToolSection({ tools, sortBy, onSortChange, onBook, onViewBookings, language }) {
  const t = translations[language]
  return (
    <section className="tool-section" id="tools">
      <div className="section-heading">
        <div>
          <p className="section-kicker">{t.nearbySection}</p>
          <h2>{t.popularTools}</h2>
        </div>
        <label className="sort-control">
          <span>{t.sort}</span>
          <select value={sortBy} onChange={(event) => onSortChange(event.target.value)}>
            <option value="popular">{t.popular}</option>
            <option value="price-low">{t.priceLow}</option>
            <option value="rating">{t.rating}</option>
            <option value="distance">{t.distance}</option>
          </select>
        </label>
      </div>
      {tools.length > 0 ? (
        <div className="tool-grid">
          {tools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} onBook={onBook} onViewBookings={onViewBookings} language={language} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span>🔎</span>
          <h3>{t.notFound}</h3>
          <p>{t.tryAgain}</p>
        </div>
      )}
    </section>
  )
}