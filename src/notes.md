# Day 21 - React Weather App (Phase 3 Final Project)

## What I built
A complete weather app using the real OpenWeatherMap free API:
- Current weather: temperature, feels like, humidity, wind, visibility, pressure, sunrise/sunset
- 5-day daily forecast with high/low temps and weather icons
- 24-hour hourly forecast
- Dynamic background that changes with weather condition
- Celsius/Fahrenheit toggle (stored in localStorage)
- Last searched city persisted in localStorage
- In-memory cache to avoid duplicate API calls
- Search with popular city suggestions dropdown
- Quick-access city buttons
- Loading skeleton, error state with helpful tips

## Custom Hook — useWeather
Encapsulates all weather logic outside the component:
- useState for current, forecast, loading, error, city, unit
- useEffect to fetch when city or unit changes
- useCallback to memoize fetchWeather
- Promise.all to fetch current + forecast in parallel
- localStorage for persistence

## Key React concepts used
useState       — current, forecast, loading, error, city, unit, showInfo
useEffect      — fetch on city/unit change, close dropdown on outside click
useCallback    — memoize fetchWeather to prevent infinite loops
useRef         — input ref for focus, wrap ref for outside click detection
Custom hook    — useWeather() separates logic from UI
Derived state  — theme computed from current weather condition

## API Endpoints
Current:  GET /weather?q={city}&appid={key}&units={metric|imperial}
Forecast: GET /forecast?q={city}&appid={key}&units={metric|imperial}&cnt=40

## Forecast Processing
/forecast returns 40 entries (every 3 hours for 5 days)
Filter to get one entry per day at around noon (11:00-14:00)
Fallback: take first entry per day if noon entries not found

## Performance
In-memory cache: CACHE[city-unit] = { current, forecast }
Avoids re-fetching same city+unit combination
localStorage: persists lastCity and unit between sessions
Promise.all: current + forecast fetch in parallel (faster)

## Error Handling
404 — city not found → helpful message
401 — invalid API key → instructions to fix
429 — rate limited → wait message
Network error → generic retry button

## Phase 3 Complete — React Summary
Day 15 — React setup, JSX, components, Virtual DOM
Day 16 — Props and component composition
Day 17 — useState hook in depth
Day 18 — useEffect hook
Day 19 — Forms and controlled components
Day 20 — React Router v6
Day 21 — Weather App (everything combined)

Next: Phase 4 — Node.js + Express + Database (Day 22)