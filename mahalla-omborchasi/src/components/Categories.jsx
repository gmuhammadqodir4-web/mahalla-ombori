import { categories, translations } from '../data/toolsData'

const icons = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
  hammer: <><path d="m14 4 6 6-3 3-6-6Z"/><path d="m10 8-7 7 6 6 7-7"/></>,
  leaf: <><path d="M20 4C10 4 5 9 5 15c0 3 2 5 5 5 6 0 10-6 10-16Z"/><path d="M5 20c3-6 7-9 12-12"/></>,
  sparkles: <><path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5Z"/><path d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7Z"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
  bolt: <path d="M13 2 5 14h7l-1 8 8-12h-7Z"/>,
}

export default function Categories({ activeCategory, onCategoryChange, language }) {
  const t = translations[language]
  const categoryNames = {
    all: t.all,
    construction: t.construction,
    garden: t.garden,
    cleaning: t.cleaning,
    event: t.event,
    electrical: t.electrical,
  }
  return (
    <section className="categories" aria-label={t.categoryAria}>
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          className={activeCategory === category.id ? 'category active' : 'category'}
          onClick={() => onCategoryChange(category.id)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">{icons[category.icon]}</svg>
          {categoryNames[category.id]}
        </button>
      ))}
    </section>
  )
}