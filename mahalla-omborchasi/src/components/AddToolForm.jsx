import { useState } from 'react'
import { categories, translations } from '../data/toolsData'

export default function AddToolForm({ onClose, onAdd, language }) {
  const t = translations[language]
  const categoryNames = {
    construction: t.construction,
    garden: t.garden,
    cleaning: t.cleaning,
    event: t.event,
    electrical: t.electrical,
  }
  const [form, setForm] = useState({ name: '', category: 'construction', price: '', image: '' })

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  function submit(event) {
    event.preventEvent?.()
    event.preventDefault()
    if (!form.name.trim() || !form.price || !form.image.trim()) return
    onAdd({
      id: Date.now(),
      name: form.name.trim(),
      category: form.category,
      price: Number(form.price),
      rating: 5,
      reviews: 0,
      distance: '350 m',
      owner: language === 'ru' ? 'Вы' : language === 'en' ? 'You' : 'Siz',
      image: form.image.trim(),
      available: [0, 1, 2, 3, 4, 5, 6],
      description: language === 'ru'
        ? 'Новый инструмент в районе.'
        : language === 'en'
          ? 'A newly added neighborhood tool.'
          : 'Mahalla omboriga yangi qo‘shilgan uskuna.',
    })
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="add-panel" role="dialog" aria-modal="true" aria-label={t.addTitle}>
        <div className="panel-header">
          <div>
            <p className="section-kicker">{t.addKicker}</p>
            <h2>{t.addTitle}</h2>
          </div>
          <button type="button" className="close-button" onClick={onClose} aria-label={t.close}>×</button>
        </div>
        <form className="add-form" onSubmit={submit}>
          <label>{t.toolName}<input name="name" value={form.name} onChange={updateField} placeholder={t.namePlaceholder} required /></label>
          <label>{t.category}
            <select name="category" value={form.category} onChange={updateField}>
              {categories.filter((category) => category.id !== 'all').map((category) => (
                <option key={category.id} value={category.id}>{categoryNames[category.id]}</option>
              ))}
            </select>
          </label>
          <label>{t.dailyPrice} ({t.sum})<input name="price" type="number" min="1000" value={form.price} onChange={updateField} placeholder={t.pricePlaceholder} required /></label>
          <label>{t.imageLink}<input name="image" type="url" value={form.image} onChange={updateField} placeholder="https://..." required /></label>
          <button type="submit" className="submit-tool">{t.submitTool}</button>
        </form>
      </section>
    </div>
  )
}