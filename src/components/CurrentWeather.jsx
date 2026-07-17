import { WEATHER_ICONS } from '../config'

function CurrentWeather({ data, unit, accent, cardBg }) {
  if (!data) return null

  const { name, sys, main, weather, wind, visibility, clouds } = data
  const icon        = WEATHER_ICONS[weather[0].icon] || '🌡️'
  const tempUnit    = unit === 'metric' ? '°C' : '°F'
  const speedUnit   = unit === 'metric' ? 'm/s' : 'mph'
  const sunrise     = new Date(sys.sunrise * 1000).toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' })
  const sunset      = new Date(sys.sunset  * 1000).toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' })
  const feelsLike   = Math.round(main.feels_like)
  const temp        = Math.round(main.temp)
  const tempMax     = Math.round(main.temp_max)
  const tempMin     = Math.round(main.temp_min)

  return (
    <div style={{ animation:'fadeIn 0.5s ease' }}>

      {/* Main temperature display */}
      <div style={styles.mainDisplay}>
        <div style={styles.iconWrap}>
          <span style={styles.weatherIcon}>{icon}</span>
        </div>
        <div style={styles.tempWrap}>
          <h1 style={{ ...styles.temp, color: accent }}>
            {temp}<span style={styles.tempUnit}>{tempUnit}</span>
          </h1>
          <p style={styles.description}>{weather[0].description}</p>
          <p style={styles.cityName}>
            {name}, {sys.country}
          </p>
          <p style={styles.datetime}>
            {new Date().toLocaleDateString('en-IN', { weekday:'long', day:'numeric', month:'long' })}
          </p>
        </div>
      </div>

      {/* High / Low / Feels like */}
      <div style={{ ...styles.hlRow, background:cardBg }}>
        <div style={styles.hlItem}>
          <span style={styles.hlLabel}>Feels like</span>
          <span style={{ ...styles.hlVal, color:accent }}>{feelsLike}{tempUnit}</span>
        </div>
        <div style={styles.hlDivider} />
        <div style={styles.hlItem}>
          <span style={styles.hlLabel}>High</span>
          <span style={{ ...styles.hlVal, color:accent }}>{tempMax}{tempUnit}</span>
        </div>
        <div style={styles.hlDivider} />
        <div style={styles.hlItem}>
          <span style={styles.hlLabel}>Low</span>
          <span style={{ ...styles.hlVal, color:accent }}>{tempMin}{tempUnit}</span>
        </div>
      </div>

      {/* Detail stats grid */}
      <div style={styles.statsGrid}>
        {[
          { icon:'💧', label:'Humidity',    val:`${main.humidity}%`                   },
          { icon:'💨', label:'Wind',         val:`${wind.speed} ${speedUnit}`          },
          { icon:'👁️', label:'Visibility',  val:`${(visibility/1000).toFixed(1)} km`  },
          { icon:'☁️', label:'Cloud Cover',  val:`${clouds.all}%`                      },
          { icon:'🔻', label:'Pressure',     val:`${main.pressure} hPa`               },
          { icon:'🌅', label:'Sunrise',      val:sunrise                               },
          { icon:'🌇', label:'Sunset',       val:sunset                                },
          { icon:'💦', label:'Min Humidity', val:`${Math.min(main.humidity, 100)}%`    },
        ].map(stat => (
          <div key={stat.label} style={{ ...styles.statCard, background:cardBg }}>
            <span style={styles.statIcon}>{stat.icon}</span>
            <p style={styles.statLabel}>{stat.label}</p>
            <p style={{ ...styles.statVal, color:accent }}>{stat.val}</p>
          </div>
        ))}
      </div>

    </div>
  )
}

const styles = {
  mainDisplay: { display:'flex', alignItems:'center', gap:'24px', marginBottom:'20px' },
  iconWrap:    { flexShrink:0 },
  weatherIcon: { fontSize:'80px', display:'block', filter:'drop-shadow(0 4px 12px rgba(0,0,0,0.3))' },
  tempWrap:    { flex:1 },
  temp:        { fontSize:'72px', fontWeight:'800', lineHeight:'1', fontFamily:'Fira Code,monospace' },
  tempUnit:    { fontSize:'32px', fontWeight:'500', marginLeft:'4px' },
  description: { fontSize:'18px', color:'rgba(255,255,255,0.8)', textTransform:'capitalize', marginTop:'4px', marginBottom:'4px' },
  cityName:    { fontSize:'22px', fontWeight:'700', color:'#fff' },
  datetime:    { fontSize:'13px', color:'rgba(255,255,255,0.5)', marginTop:'2px' },
  hlRow:       { display:'flex', borderRadius:'14px', padding:'16px 24px', marginBottom:'16px', justifyContent:'space-around' },
  hlItem:      { textAlign:'center' },
  hlLabel:     { display:'block', fontSize:'11px', color:'rgba(255,255,255,0.5)', textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:'4px' },
  hlVal:       { display:'block', fontSize:'22px', fontWeight:'800', fontFamily:'Fira Code,monospace' },
  hlDivider:   { width:'1px', background:'rgba(255,255,255,0.1)' },
  statsGrid:   { display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'10px' },
  statCard:    { borderRadius:'12px', padding:'14px', textAlign:'center' },
  statIcon:    { fontSize:'20px', display:'block', marginBottom:'6px' },
  statLabel:   { fontSize:'11px', color:'rgba(255,255,255,0.5)', textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:'4px' },
  statVal:     { fontSize:'15px', fontWeight:'700', fontFamily:'Fira Code,monospace' },
}

export default CurrentWeather