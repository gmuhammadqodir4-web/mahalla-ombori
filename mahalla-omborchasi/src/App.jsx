import { useMemo, useState } from 'react'
import { Route, Routes, useNavigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Categories from './components/Categories'
import ToolSection from './components/ToolSection'
import BookingPanel from './components/BookingPanel'
import AddToolForm from './components/AddToolForm'
import Footer from './components/Footer'
import ToolDetails from './components/ToolDetails'
import { AboutPage, ProductsPage, StorePage } from './components/Pages'
import { initialTools, translations } from './data/toolsData'

function App() {
  const navigate = useNavigate()
  const [tools, setTools] = useState(initialTools)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [sortBy, setSortBy] = useState('popular')
  const [bookings, setBookings] = useState([])
  const [addOpen, setAddOpen] = useState(false)
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')
  const [language, setLanguage] = useState('uz')
  const t = translations[language]
  const closeBookings = () => {
    navigate('/')
  }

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

  function handleBook(tool, day, dateLabel = '') {
    const dayNames = language === 'ru'
      ? ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота']
      : language === 'en'
        ? ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
        : ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba']
    setBookings((current) => {
      if (current.some((booking) => booking.id === tool.id && booking.day === day && booking.dateLabel === dateLabel)) return current
      return [...current, { ...tool, day, dayName: dayNames[day], dateLabel }]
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
        onBookingsClick={() => navigate('/bookings')}
        onAddClick={() => setAddOpen(true)}
        theme={theme}
        onThemeChange={() => setTheme((current) => {
          const nextTheme = current === 'light' ? 'dark' : 'light'
          localStorage.setItem('theme', nextTheme)
          return nextTheme
        })}
        language={language}
        onLanguageChange={(value) => {
          setLanguage(value)
          document.documentElement.lang = value === 'uz' ? 'uz' : value === 'ru' ? 'ru' : 'en'
          document.title = value === 'ru' ? 'Склад района' : value === 'en' ? 'Neighborhood Tool Library' : 'Mahalla Ombori'
        }}
      />
      <main>
        <Routes>
          <Route path="/" element={
            <>
              <Hero search={search} onSearchChange={setSearch} language={language} />
              <Categories activeCategory={activeCategory} onCategoryChange={setActiveCategory} language={language} />
              <ToolSection
                tools={visibleTools}
                sortBy={sortBy}
                onSortChange={setSortBy}
                onBook={handleBook}
                language={language}
              />
            </>
          } />
          <Route path="/tool/:id" element={<ToolDetails tools={tools} onBook={handleBook} language={language} />} />
          <Route path="/products" element={<ProductsPage tools={tools} language={language} />} />
          <Route path="/about" element={<AboutPage language={language} />} />
          <Route path="/store" element={<StorePage language={language} />} />
          <Route path="/bookings" element={
            <BookingPanel
              bookings={bookings}
              onClose={closeBookings}
              onRemove={handleRemoveBooking}
              language={language}
            />
          } />
        </Routes>
      </main>
      <Footer language={language} />
      {addOpen && <AddToolForm onClose={() => setAddOpen(false)} onAdd={handleAdd} language={language} />}
    </div>
  )
}

export default App
