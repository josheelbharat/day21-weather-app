// ══════════════════════════════════════
// OpenWeatherMap API Configuration
// Replace YOUR_API_KEY with your actual key
// ══════════════════════════════════════

export const API_KEY  = '22f15fc64388a7b936eb82614374cc03'
export const BASE_URL = 'https://api.openweathermap.org/data/2.5'

// Weather condition → background gradient mapping
export const WEATHER_THEMES = {
  Clear:        { bg:'linear-gradient(135deg,#0F2027,#203A43,#2C5364)', accent:'#FCD34D', card:'rgba(255,255,255,0.08)' },
  Clouds:       { bg:'linear-gradient(135deg,#2C3E50,#3F4C6B,#606c88)', accent:'#94A3B8', card:'rgba(255,255,255,0.07)' },
  Rain:         { bg:'linear-gradient(135deg,#1A1A2E,#16213E,#0F3460)', accent:'#60A5FA', card:'rgba(255,255,255,0.07)' },
  Drizzle:      { bg:'linear-gradient(135deg,#1A1A2E,#16213E,#0F3460)', accent:'#7DD3FC', card:'rgba(255,255,255,0.07)' },
  Thunderstorm: { bg:'linear-gradient(135deg,#0D0D0D,#1A0533,#2D0B55)', accent:'#A78BFA', card:'rgba(255,255,255,0.06)' },
  Snow:         { bg:'linear-gradient(135deg,#E0E7FF,#C7D2FE,#A5B4FC)', accent:'#fff',    card:'rgba(255,255,255,0.3)'  },
  Mist:         { bg:'linear-gradient(135deg,#2C3E50,#4CA1AF,#56CCF2)', accent:'#E0F2FE', card:'rgba(255,255,255,0.08)' },
  Fog:          { bg:'linear-gradient(135deg,#2C3E50,#4CA1AF,#56CCF2)', accent:'#E0F2FE', card:'rgba(255,255,255,0.08)' },
  Haze:         { bg:'linear-gradient(135deg,#2C3E50,#4CA1AF,#56CCF2)', accent:'#E0F2FE', card:'rgba(255,255,255,0.08)' },
  default:      { bg:'linear-gradient(135deg,#1A1A2E,#16213E,#0F3460)', accent:'#1D9E75', card:'rgba(255,255,255,0.08)' },
}

export const WEATHER_ICONS = {
  '01d':'☀️','01n':'🌙',
  '02d':'⛅','02n':'⛅',
  '03d':'☁️','03n':'☁️',
  '04d':'☁️','04n':'☁️',
  '09d':'🌧️','09n':'🌧️',
  '10d':'🌦️','10n':'🌦️',
  '11d':'⛈️','11n':'⛈️',
  '13d':'❄️','13n':'❄️',
  '50d':'🌫️','50n':'🌫️',
}

export const POPULAR_CITIES = [
  'Mumbai','Delhi','Bangalore','Chennai',
  'Hyderabad','Kolkata','Pune','Ahmedabad',
  'Guwahati','Tezpur',
]