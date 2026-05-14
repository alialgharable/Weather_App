const RAPIDAPI_KEY = import.meta.env.VITE_RAPIDAPI_KEY || import.meta.env.VITE_API_KEY || ''
const RAPIDAPI_HOST = import.meta.env.VITE_RAPIDAPI_HOST || 'wft-geo-db.p.rapidapi.com'
const CITY_API_BASE = import.meta.env.VITE_CITY_API_URL || 'https://wft-geo-db.p.rapidapi.com/v1/geo/cities'


const OPENWEATHER_KEY = import.meta.env.VITE_OPENWEATHER_KEY || import.meta.env.VITE_WEATHER_API_KEY || import.meta.env.VITE_API_KEY || ''
const OPENWEATHER_BASE = import.meta.env.VITE_OPENWEATHER_URL || import.meta.env.VITE_WEATHER_API_URL || 'https://api.openweathermap.org'

export async function lookupCity(query: string) {
  const params = new URLSearchParams({ namePrefix: query, limit: '5' })
  const url = `${CITY_API_BASE}?${params.toString()}`

  const res = await fetch(url, {
    method: 'GET',
    headers: {
      'X-RapidAPI-Key': RAPIDAPI_KEY,
      'X-RapidAPI-Host': RAPIDAPI_HOST,
    },
  })

  if (!res.ok) {
    throw new Error(`City lookup failed: ${res.status} ${res.statusText}`)
  }

  const body = await res.json()

  return body.data ?? body
}

export async function fetchWeatherByCoords(lat: number, lon: number) {
  const params = new URLSearchParams({
    lat: String(lat),
    lon: String(lon),
    units: 'metric',
    appid: OPENWEATHER_KEY,
  })

  const url = `${OPENWEATHER_BASE}/data/2.5/weather?${params.toString()}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Weather fetch failed: ${res.status} ${res.statusText}`)
  const data = await res.json()
  return {
    current: {
      temp: data.main?.temp,
      weather: data.weather,
      description: data.weather?.[0]?.description,
      icon: data.weather?.[0]?.icon,
    },
    daily: [],
    raw: data,
  }
}
