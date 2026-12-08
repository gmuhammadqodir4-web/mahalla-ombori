import { useMemo, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Categories from './components/Categories'
import ToolSection from './components/ToolSection'
import BookingPanel from './components/BookingPanel'
import AddToolForm from './components/AddToolForm'
import Footer from './components/Footer'
import { initialTools, translations } from './data/toolsData'

function App() {
  const [tools, setTools] = useState(initialTools)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [sortBy, setSortBy] = useState('popular')
  const [bookings, setBookings] = useState([])
  const [bookingOpen, setBookingOpen] = useState(false)
  const [addOpen, setAddOpen] = useState(false)
  const [theme, setTheme] = useState('light')
  const [language, setLanguage] = useState('uz')
  const t = translations[language]

  const visibleTools = useMemo(() => {
    const query = search.toLowerCase().trim()
    const localizedTools = tools.map((tool) => ({
      ...tool,
      name: t.toolNames?.[tool.id] || tool.name,
    }))
    const filtered = localizedTools.filter((tool) => {
      const matchesCategory = activeCategory === 'all' || tool.category === activeCategory
      const matchesSearch = !query || `${tool.name} ${tool.description} ${tool.owner}`.toLowerCase().includes(query)
      return matchesCategory && matchesSearch
    })

    return [...filtered].sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price
      if (sortBy === 'rating') return b.rating - a.rating
      if (sortBy === 'distance') return parseFloat(a.distance) - parseFloat(b.distance)
      return b.reviews - a.reviews
    })
  }, [tools, search, activeCategory, sortBy, t])

  function handleBook(tool, day) {
    const dayNames = language === 'ru'
      ? ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота']
      : language === 'en'
        ? ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
        : ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba']
    setBookings((current) => {
      if (current.some((booking) => booking.id === tool.id && booking.day === day)) return current
      return [...current, { ...tool, day, dayName: dayNames[day] }]
    })
    setTools((current) => current.map((item) => (
      item.id === tool.id
        ? { ...item, available: item.available.filter((availableDay) => availableDay !== day) }
        : item
    )))
  }

  function handleRemoveBooking(index) {
    setBookings((current) => {
      const booking = current[index]
      if (booking) {
        setTools((items) => items.map((item) => (
          item.id === booking.id
            ? { ...item, available: [...item.available, booking.day].sort((a, b) => a - b) }
            : item
        )))
      }
      return current.filter((_, itemIndex) => itemIndex !== index)
    })
  }

  function handleAdd(tool) {
    setTools((current) => [tool, ...current])
    setActiveCategory('all')
    setAddOpen(false)
  }

  return (
    <div className="app-shell" data-theme={theme}>
      <Navbar
        bookingCount={bookings.length}
        onBookingsClick={() => setBookingOpen(true)}
        onAddClick={() => setAddOpen(true)}
        theme={theme}
        onThemeChange={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}
        language={language}
        onLanguageChange={(value) => {
          setLanguage(value)
          document.documentElement.lang = value === 'uz' ? 'uz' : value === 'ru' ? 'ru' : 'en'
          document.title = value === 'ru' ? 'Склад района' : value === 'en' ? 'Neighborhood Tool Library' : 'Mahalla Ombori'
        }}
      />
      <main>
        <Hero search={search} onSearchChange={setSearch} language={language} />
        <Categories activeCategory={activeCategory} onCategoryChange={setActiveCategory} language={language} />
        <ToolSection
          tools={visibleTools}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onBook={handleBook}
          onViewBookings={() => setBookingOpen(true)}
          language={language}
        />
      </main>
      <Footer language={language} />
      {bookingOpen && (
        <BookingPanel
          bookings={bookings}
          onClose={() => setBookingOpen(false)}
          onRemove={handleRemoveBooking}
          language={language}
        />
      )}
      {addOpen && <AddToolForm onClose={() => setAddOpen(false)} onAdd={handleAdd} language={language} />}
    </div>
  )
}

export default App
