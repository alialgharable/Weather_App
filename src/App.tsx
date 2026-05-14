import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'
import { lookupCity, fetchWeatherByCoords } from './api'

function App() {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [current, setCurrent] = useState<any>(null)
  const [forecast, setForecast] = useState<any[]>([])

  async function handleSearch() {
    setError(null)
    if (!query.trim()) return
    setLoading(true)
    try {
      const cityResp = await lookupCity(query.trim())
      const first = Array.isArray(cityResp) ? cityResp[0] : cityResp
      if (!first) {
        setError('City not found')
        setLoading(false)
        return
      }

      const lat = first.lat ?? first.latitude ?? first.location?.lat
      const lon = first.lon ?? first.longitude ?? first.location?.lon
      if (lat == null || lon == null) {
        setError('City response missing coordinates — use city id variant instead')
        setLoading(false)
        return
      }

      const weather = await fetchWeatherByCoords(Number(lat), Number(lon))
      setCurrent({
        city: first.name || first.city || `${first.name}, ${first.country}`,
        temp: weather.current?.temp ?? weather.temperature ?? '—',
        description: weather.current?.weather?.[0]?.description ?? weather.current?.desc,
        iconUrl: weather.current?.weather?.[0]?.icon ? `https://openweathermap.org/img/wn/${weather.current.weather[0].icon}@2x.png` : ''
      })
      setForecast(weather.daily ?? weather.forecast ?? [])
    } catch (err: any) {
      setError(err?.message || 'Request failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-root">
      <Header />
      <main className="container">
        <SearchBar value={query} onChange={setQuery} onSearch={handleSearch} />
        {error && <div style={{ color: 'crimson' }}>{error}</div>}
        <section className="content">
          <div className="left">
            <WeatherCard {...(current ?? { city: '—', temp: '--', description: 'No data' })} loading={loading} />
          </div>
          <div className="right">
          </div>
        </section>
      </main>
    </div>
  )
}

export default App