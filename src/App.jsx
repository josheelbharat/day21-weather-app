// ══════════════════════════════════════
// Day 21 — React Weather App
// Phase 3 Final Project
// ══════════════════════════════════════

import { useState }         from 'react'
import { useWeather }       from './hooks/useWeather'
import { WEATHER_THEMES, POPULAR_CITIES } from './config'
import SearchBar            from './components/SearchBar'
import CurrentWeather       from './components/CurrentWeather'
import Forecast             from './components/Forecast'
import HourlyForecast       from './components/HourlyForecast'
import ErrorState           from './components/ErrorState'
import LoadingState         from './components/LoadingState'

function App() {
  const { current, forecast, loading, error, city, unit, search, toggleUnit, refetch } = useWeather()
  const [showInfo, setShowInfo] = useState(false)

  // Get theme based on current weather condition
  const condition = current?.weather?.[0]?.main || 'default'
  const theme     = WEATHER_THEMES[condition] || WEATHER_THEMES.default
  const { bg, accent, card: cardBg } = theme

  return (
    <div style={{ ...styles.app, background:bg }}>

      {/* HEADER */}
      <header style={styles.header}>
        <div style={styles.headerInner}>

          <div style={styles.headerLeft}>
            <h1 style={styles.appTitle}>
              ⛅ <span style={{ color:accent }}>WeatherNow</span>
            </h1>
            <p style={styles.appSub}>Day 21 · 40-day Full Stack Sprint · Josheel Bharat</p>
          </div>

          <div style={styles.headerRight}>
            {/* Unit toggle */}
            <button
              style={{ ...styles.unitToggle, borderColor:accent, color:accent }}
              onClick={toggleUnit}
            >
              {unit === 'metric' ? '°C → °F' : '°F → °C'}
            </button>

            {/* Info toggle */}
            <button
              style={styles.infoBtn}
              onClick={() => setShowInfo(s => !s)}
            >
              ℹ️
            </button>
          </div>

        </div>

        {/* SEARCH BAR */}
        <div style={styles.searchWrap}>
          <SearchBar
            onSearch={search}
            currentCity={city}
            accent={accent}
          />
        </div>

        {/* QUICK CITY BUTTONS */}
        <div style={styles.quickCities}>
          {POPULAR_CITIES.slice(0, 6).map(c => (
            <button
              key={c}
              style={{
                ...styles.quickBtn,
                background: c === city ? accent : 'rgba(255,255,255,0.08)',
                color:      c === city ? '#fff'  : 'rgba(255,255,255,0.7)',
                borderColor:c === city ? accent  : 'rgba(255,255,255,0.15)',
              }}
              onClick={() => search(c)}
            >
              {c}
            </button>
          ))}
        </div>

      </header>

      {/* INFO PANEL */}
      {showInfo && (
        <div style={styles.infoPanel}>
          <div style={styles.infoPanelInner}>
            <h3 style={{ color:accent, marginBottom:'12px', fontSize:'16px', fontWeight:'700' }}>
              How this app works
            </h3>
            <div style={styles.infoGrid}>
              {[
                { hook:'useWeather()', desc:'Custom hook — manages API calls, loading, error, and unit state' },
                { hook:'Promise.all()', desc:'Fetches current weather AND 5-day forecast in parallel' },
                { hook:'useEffect',    desc:'Re-fetches whenever city or unit changes' },
                { hook:'localStorage', desc:'Persists last city and unit preference across sessions' },
                { hook:'In-memory cache', desc:'Caches results to avoid duplicate API calls' },
                { hook:'WEATHER_THEMES', desc:'Dynamic background gradient based on weather condition' },
              ].map(item => (
                <div key={item.hook} style={styles.infoItem}>
                  <code style={{ ...styles.infoCode, color:accent }}>{item.hook}</code>
                  <p style={styles.infoDesc}>{item.desc}</p>
                </div>
              ))}
            </div>
            <button
              style={{ ...styles.closeInfoBtn, borderColor:accent, color:accent }}
              onClick={() => setShowInfo(false)}
            >
              Close ✕
            </button>
          </div>
        </div>
      )}

      {/* MAIN CONTENT */}
      <main style={styles.main}>

        {loading && <LoadingState accent={accent} />}

        {!loading && error && (
          <ErrorState message={error} onRetry={refetch} />
        )}

        {!loading && !error && current && (
          <div style={{ animation:'fadeIn 0.5s ease' }}>
            <CurrentWeather
              data={current}
              unit={unit}
              accent={accent}
              cardBg={cardBg}
            />
            <HourlyForecast
              data={forecast.length ? null : null}
              unit={unit}
              accent={accent}
              cardBg={cardBg}
            />
            <Forecast
              data={forecast}
              unit={unit}
              accent={accent}
              cardBg={cardBg}
            />
          </div>
        )}

        {!loading && !error && !current && (
          <div style={styles.emptyState}>
            <p style={{ fontSize:'48px', marginBottom:'12px' }}>🌍</p>
            <h3 style={{ color:'#fff', fontSize:'20px', marginBottom:'8px' }}>Search for a city</h3>
            <p style={{ color:'rgba(255,255,255,0.5)', fontSize:'14px' }}>
              Enter a city name above to get current weather and 5-day forecast
            </p>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <p>Data from OpenWeatherMap · Built with React · Day 21 of 40-day sprint</p>
        <p style={{ opacity:0.5, marginTop:'4px' }}>Last updated: {new Date().toLocaleTimeString()}</p>
      </footer>

    </div>
  )
}

const styles = {
  app:         { minHeight:'100vh', display:'flex', flexDirection:'column', transition:'background 0.8s ease' },

  header:      { padding:'24px 32px 16px', backdropFilter:'blur(8px)' },
  headerInner: { maxWidth:'800px', margin:'0 auto', display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'20px' },
  headerLeft:  {},
  appTitle:    { fontSize:'24px', fontWeight:'800', color:'#fff', marginBottom:'2px' },
  appSub:      { fontSize:'11px', color:'rgba(255,255,255,0.4)' },
  headerRight: { display:'flex', gap:'10px', alignItems:'center' },
  unitToggle:  { padding:'8px 14px', background:'rgba(255,255,255,0.08)', border:'2px solid', borderRadius:'8px', fontSize:'13px', fontWeight:'700', cursor:'pointer', fontFamily:'inherit', transition:'all 0.2s' },
  infoBtn:     { width:'36px', height:'36px', background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.15)', borderRadius:'8px', fontSize:'16px', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' },

  searchWrap:  { maxWidth:'800px', margin:'0 auto 14px' },

  quickCities: { maxWidth:'800px', margin:'0 auto', display:'flex', gap:'8px', flexWrap:'wrap' },
  quickBtn:    { padding:'6px 14px', border:'1px solid', borderRadius:'50px', fontSize:'12px', fontWeight:'600', cursor:'pointer', fontFamily:'inherit', transition:'all 0.2s' },

  infoPanel:      { background:'rgba(0,0,0,0.5)', backdropFilter:'blur(12px)', padding:'20px 32px' },
  infoPanelInner: { maxWidth:'800px', margin:'0 auto' },
  infoGrid:       { display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'12px', marginBottom:'16px' },
  infoItem:       { background:'rgba(255,255,255,0.06)', borderRadius:'10px', padding:'12px' },
  infoCode:       { fontFamily:'Fira Code,monospace', fontSize:'12px', fontWeight:'700', display:'block', marginBottom:'6px' },
  infoDesc:       { fontSize:'12px', color:'rgba(255,255,255,0.6)', lineHeight:'1.5' },
  closeInfoBtn:   { padding:'7px 16px', background:'transparent', border:'1px solid', borderRadius:'8px', fontSize:'13px', fontWeight:'700', cursor:'pointer', fontFamily:'inherit' },

  main:        { flex:1, maxWidth:'800px', margin:'0 auto', width:'100%', padding:'20px 32px' },
  emptyState:  { textAlign:'center', padding:'80px 20px' },

  footer:      { textAlign:'center', padding:'20px 32px', color:'rgba(255,255,255,0.3)', fontSize:'12px' },
}

export default App