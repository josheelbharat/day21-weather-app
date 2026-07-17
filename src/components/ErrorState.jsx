function ErrorState({ message, onRetry }) {
  return (
    <div style={styles.wrap}>
      <div style={styles.iconWrap}>
        <span style={{ fontSize:'48px' }}>⚠️</span>
      </div>
      <h3 style={styles.title}>Something went wrong</h3>
      <p style={styles.message}>{message}</p>
      <div style={styles.tips}>
        {message?.includes('not found') && (
          <p style={styles.tip}>💡 Check the city name spelling. Try "Mumbai" instead of "Bombay".</p>
        )}
        {message?.includes('API key') && (
          <p style={styles.tip}>💡 Make sure you replaced YOUR_API_KEY_HERE in config.js with your actual OpenWeatherMap key.</p>
        )}
        {message?.includes('401') && (
          <p style={styles.tip}>💡 New API keys take up to 2 hours to activate. Wait and try again.</p>
        )}
      </div>
      <button style={styles.retryBtn} onClick={onRetry}>
        🔄 Try Again
      </button>
    </div>
  )
}

const styles = {
  wrap:     { display:'flex', flexDirection:'column', alignItems:'center', padding:'48px 32px', textAlign:'center', animation:'fadeIn 0.4s ease' },
  iconWrap: { marginBottom:'16px' },
  title:    { fontSize:'20px', fontWeight:'700', color:'#fff', marginBottom:'8px' },
  message:  { fontSize:'14px', color:'rgba(255,255,255,0.6)', marginBottom:'16px', maxWidth:'380px', lineHeight:'1.6' },
  tips:     { marginBottom:'20px' },
  tip:      { fontSize:'13px', color:'rgba(255,255,255,0.5)', padding:'8px 16px', background:'rgba(255,255,255,0.06)', borderRadius:'8px', marginTop:'8px', lineHeight:'1.6', maxWidth:'380px' },
  retryBtn: { padding:'11px 24px', background:'#1D9E75', color:'#fff', border:'none', borderRadius:'10px', fontSize:'14px', fontWeight:'700', cursor:'pointer', fontFamily:'inherit' },
}

export default ErrorState