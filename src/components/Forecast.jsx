import { WEATHER_ICONS } from '../config'

function Forecast({ data, unit, accent, cardBg }) {
  if (!data || data.length === 0) return null

  const tempUnit = unit === 'metric' ? '°C' : '°F'

  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

  return (
    <div style={styles.wrap}>
      <h3 style={styles.title}>5-Day Forecast</h3>
      <div style={styles.grid}>
        {data.map((item, i) => {
          const date       = new Date(item.dt * 1000)
          const dayName    = i === 0 ? 'Today' : days[date.getDay()]
          const icon       = WEATHER_ICONS[item.weather[0].icon] || '🌡️'
          const tempMax    = Math.round(item.main.temp_max)
          const tempMin    = Math.round(item.main.temp_min)
          const desc       = item.weather[0].description
          const humidity   = item.main.humidity
          const windSpeed  = Math.round(item.wind.speed)
          const speedUnit  = unit === 'metric' ? 'm/s' : 'mph'

          return (
            <div key={item.dt} style={{ ...styles.card, background:cardBg }}>
              <p style={styles.dayName}>{dayName}</p>
              <p style={styles.dateStr}>
                {date.toLocaleDateString('en-IN', { day:'numeric', month:'short' })}
              </p>
              <span style={styles.icon}>{icon}</span>
              <p style={styles.desc}>{desc}</p>
              <div style={styles.temps}>
                <span style={{ ...styles.tempMax, color:accent }}>{tempMax}{tempUnit}</span>
                <span style={styles.tempMin}>{tempMin}{tempUnit}</span>
              </div>
              <div style={styles.extras}>
                <span style={styles.extra}>💧 {humidity}%</span>
                <span style={styles.extra}>💨 {windSpeed}{speedUnit}</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

const styles = {
  wrap:    { marginTop:'24px' },
  title:   { fontSize:'16px', fontWeight:'700', color:'rgba(255,255,255,0.8)', marginBottom:'12px', textTransform:'uppercase', letterSpacing:'1px' },
  grid:    { display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:'10px' },
  card:    { borderRadius:'14px', padding:'16px 12px', textAlign:'center', display:'flex', flexDirection:'column', alignItems:'center', gap:'6px', transition:'transform 0.2s', cursor:'default' },
  dayName: { fontSize:'14px', fontWeight:'700', color:'#fff' },
  dateStr: { fontSize:'11px', color:'rgba(255,255,255,0.4)' },
  icon:    { fontSize:'32px', margin:'4px 0', filter:'drop-shadow(0 2px 6px rgba(0,0,0,0.3))' },
  desc:    { fontSize:'11px', color:'rgba(255,255,255,0.6)', textTransform:'capitalize', lineHeight:'1.3', textAlign:'center' },
  temps:   { display:'flex', gap:'8px', alignItems:'center' },
  tempMax: { fontSize:'16px', fontWeight:'800', fontFamily:'Fira Code,monospace' },
  tempMin: { fontSize:'13px', fontWeight:'500', color:'rgba(255,255,255,0.4)', fontFamily:'Fira Code,monospace' },
  extras:  { display:'flex', gap:'8px' },
  extra:   { fontSize:'10px', color:'rgba(255,255,255,0.5)' },
}

export default Forecast