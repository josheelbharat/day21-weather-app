// ══════════════════════════════════════
// Custom Hook — useWeather
// Handles all API calls and state
// ══════════════════════════════════════

import { useState, useEffect, useCallback } from 'react'
import { API_KEY, BASE_URL }               from '../config'

const CACHE = {}  // simple in-memory cache

export function useWeather() {
  const [city,     setCity    ] = useState(() => localStorage.getItem('lastCity') || 'Guwahati')
  const [current,  setCurrent ] = useState(null)
  const [forecast, setForecast] = useState([])
  const [loading,  setLoading ] = useState(false)
  const [error,    setError   ] = useState(null)
  const [unit,     setUnit    ] = useState(() => localStorage.getItem('unit') || 'metric')

  const fetchWeather = useCallback(async (cityName) => {
    const key = `${cityName}-${unit}`
    if (CACHE[key]) {
      setCurrent(CACHE[key].current)
      setForecast(CACHE[key].forecast)
      return
    }

    setLoading(true)
    setError(null)

    try {
      const [currentRes, forecastRes] = await Promise.all([
        fetch(`${BASE_URL}/weather?q=${encodeURIComponent(cityName)}&appid=${API_KEY}&units=${unit}`),
        fetch(`${BASE_URL}/forecast?q=${encodeURIComponent(cityName)}&appid=${API_KEY}&units=${unit}&cnt=40`),
      ])

      if (!currentRes.ok) {
        if (currentRes.status === 404) throw new Error(`City "${cityName}" not found. Check spelling.`)
        if (currentRes.status === 401) throw new Error('Invalid API key. Check your OpenWeatherMap key.')
        if (currentRes.status === 429) throw new Error('Too many requests. Wait a minute.')
        throw new Error(`Weather API error: ${currentRes.status}`)
      }

      const [currentData, forecastData] = await Promise.all([
        currentRes.json(),
        forecastRes.json(),
      ])

      // Process 5-day forecast — one entry per day at noon
      const dailyForecast = []
      const seen = new Set()

      forecastData.list.forEach(item => {
        const date    = new Date(item.dt * 1000)
        const dateStr = date.toDateString()
        const hour    = date.getHours()

        if (!seen.has(dateStr) && hour >= 11 && hour <= 14) {
          seen.add(dateStr)
          dailyForecast.push(item)
        }
      })

      // Fallback: if noon entries not found, take one per day
      if (dailyForecast.length < 3) {
        const fallback = []
        const seenFb   = new Set()
        forecastData.list.forEach(item => {
          const dateStr = new Date(item.dt * 1000).toDateString()
          if (!seenFb.has(dateStr)) {
            seenFb.add(dateStr)
            fallback.push(item)
          }
        })
        dailyForecast.splice(0, dailyForecast.length, ...fallback.slice(0, 5))
      }

      CACHE[key] = { current: currentData, forecast: dailyForecast.slice(0, 5) }
      setCurrent(currentData)
      setForecast(dailyForecast.slice(0, 5))
      localStorage.setItem('lastCity', cityName)

    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [unit])

  // Fetch when city or unit changes
  useEffect(() => {
    fetchWeather(city)
  }, [city, unit, fetchWeather])

  // Save unit preference
  useEffect(() => {
    localStorage.setItem('unit', unit)
    // Clear cache when unit changes so we refetch with correct units
    Object.keys(CACHE).forEach(k => delete CACHE[k])
  }, [unit])

  function search(newCity) {
    setCity(newCity)
  }

  function toggleUnit() {
    setUnit(u => u === 'metric' ? 'imperial' : 'metric')
  }

  return { current, forecast, loading, error, city, unit, search, toggleUnit, refetch: () => fetchWeather(city) }
}