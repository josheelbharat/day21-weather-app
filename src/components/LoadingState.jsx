function LoadingState({ accent }) {
  return (
    <div style={styles.wrap}>
      <div style={{ ...styles.spinner, borderTopColor: accent }} />
      <p style={styles.text}>Fetching weather data...</p>
      <div style={styles.skeleton}>
        {[1,2,3].map(i => (
          <div key={i} style={{ ...styles.skeletonBar, width:`${70 + i * 10}%`, animationDelay:`${i * 0.15}s` }} />
        ))}
      </div>
    </div>
  )
}

const styles = {
  wrap:        { display:'flex', flexDirection:'column', alignItems:'center', padding:'60px 32px', gap:'20px' },
  spinner:     { width:'48px', height:'48px', border:'4px solid rgba(255,255,255,0.1)', borderTopColor:'#1D9E75', borderRadius:'50%', animation:'spin 0.8s linear infinite' },
  text:        { fontSize:'14px', color:'rgba(255,255,255,0.5)', animation:'pulse 1.5s ease infinite' },
  skeleton:    { width:'100%', maxWidth:'400px', display:'flex', flexDirection:'column', gap:'10px' },
  skeletonBar: { height:'16px', background:'rgba(255,255,255,0.06)', borderRadius:'8px', animation:'pulse 1.5s ease infinite' },
}

export default LoadingState