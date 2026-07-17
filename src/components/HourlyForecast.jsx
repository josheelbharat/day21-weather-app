import { WEATHER_ICONS } from '../config'

function HourlyForecast({ data, unit, accent, cardBg }) {
  if (!data || data.length === 0) return null

  const tempUnit = unit === 'metric' ? '°C' : '°F'
  // Show next 8 entries (24 hours, every 3h)
  const hourly   = data.slice(0, 8)

  return (
    <div style={styles.wrap}>
      <h3 style={styles.title}>24-Hour Forecast</h3>
      <div style={styles.scroll}>
        {hourly.map(item => {
          const date  = new Date(item.dt * 1000)
          const hour  = date.toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit', hour12:true })
          const icon  = WEATHER_ICONS[item.weather[0].icon] || '🌡️'
          const temp  = Math.round(item.main.temp)
          const pop   = Math.round((item.pop || 0) * 100) // precipitation probability

          return (
            <div key={item.dt} style={{ ...styles.card, background:cardBg }}>
              <p style={styles.hour}>{hour}</p>
              <span style={styles.icon}>{icon}</span>
              <p style={{ ...styles.temp, color:accent }}>{temp}{tempUnit}</p>
              {pop > 0 && <p style={styles.pop}>💧 {pop}%</p>}
            </div>
          )
        })}
      </div>
    </div>
  )
}

const styles = {
  wrap:   { marginTop:'20px' },
  title:  { fontSize:'16px', fontWeight:'700', color:'rgba(255,255,255,0.8)', marginBottom:'12px', textTransform:'uppercase', letterSpacing:'1px' },
  scroll: { display:'flex', gap:'10px', overflowX:'auto', paddingBottom:'8px' },
  card:   { borderRadius:'14px', padding:'14px 16px', textAlign:'center', display:'flex', flexDirection:'column', alignItems:'center', gap:'6px', flexShrink:0, minWidth:'80px' },
  hour:   { fontSize:'12px', color:'rgba(255,255,255,0.6)', whiteSpace:'nowrap' },
  icon:   { fontSize:'24px' },
  temp:   { fontSize:'15px', fontWeight:'700', fontFamily:'Fira Code,monospace' },
  pop:    { fontSize:'11px', color:'#60A5FA' },
}

export default HourlyForecast