import { useState, useRef, useEffect } from 'react'
import { POPULAR_CITIES }              from '../config'

function SearchBar({ onSearch, currentCity, accent }) {
  const [input,    setInput   ] = useState('')
  const [focused,  setFocused ] = useState(false)
  const [suggestions, setSuggestions] = useState([])
  const inputRef  = useRef(null)
  const wrapRef   = useRef(null)

  // Build suggestions from popular cities
  useEffect(() => {
    if (!input.trim()) { setSuggestions([]); return }
    const matches = POPULAR_CITIES.filter(c =>
      c.toLowerCase().startsWith(input.toLowerCase()) && c.toLowerCase() !== input.toLowerCase()
    )
    setSuggestions(matches.slice(0, 5))
  }, [input])

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setFocused(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  function handleSubmit(e) {
    e.preventDefault()
    const city = input.trim()
    if (!city) return
    onSearch(city)
    setInput('')
    setFocused(false)
    setSuggestions([])
    inputRef.current?.blur()
  }

  function handleSuggestion(city) {
    onSearch(city)
    setInput('')
    setFocused(false)
    setSuggestions([])
  }

  return (
    <div ref={wrapRef} style={styles.wrap}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <span style={styles.searchIcon}>🔍</span>
        <input
          ref={inputRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onFocus={() => setFocused(true)}
          placeholder={`Search city... (now: ${currentCity})`}
          style={{
            ...styles.input,
            borderColor: focused ? accent : 'rgba(255,255,255,0.2)',
            boxShadow:   focused ? `0 0 0 3px ${accent}33` : 'none',
          }}
        />
        {input && (
          <button
            type="button"
            onClick={() => setInput('')}
            style={styles.clearBtn}
          >
            ✕
          </button>
        )}
        <button type="submit" style={{ ...styles.searchBtn, background:accent }}>
          Go
        </button>
      </form>

      {/* Suggestions dropdown */}
      {focused && suggestions.length > 0 && (
        <div style={styles.dropdown}>
          {suggestions.map(city => (
            <button
              key={city}
              style={styles.suggestion}
              onMouseDown={() => handleSuggestion(city)}
            >
              📍 {city}
            </button>
          ))}
        </div>
      )}

      {/* Popular cities */}
      {focused && !input && (
        <div style={styles.dropdown}>
          <p style={styles.dropdownLabel}>Popular cities</p>
          {POPULAR_CITIES.map(city => (
            <button
              key={city}
              style={styles.suggestion}
              onMouseDown={() => handleSuggestion(city)}
            >
              🌆 {city}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

const styles = {
  wrap:         { position:'relative', width:'100%', maxWidth:'520px' },
  form:         { display:'flex', alignItems:'center', gap:'8px', position:'relative' },
  searchIcon:   { position:'absolute', left:'14px', fontSize:'16px', zIndex:1 },
  input:        { flex:1, padding:'13px 48px 13px 42px', background:'rgba(255,255,255,0.12)', border:'2px solid', borderRadius:'12px', color:'#fff', fontFamily:'inherit', fontSize:'15px', outline:'none', transition:'all 0.2s', backdropFilter:'blur(8px)' },
  clearBtn:     { position:'absolute', right:'80px', background:'none', border:'none', color:'rgba(255,255,255,0.6)', fontSize:'14px', cursor:'pointer', padding:'4px' },
  searchBtn:    { padding:'13px 20px', border:'none', borderRadius:'10px', color:'#fff', fontFamily:'inherit', fontSize:'14px', fontWeight:'700', cursor:'pointer', whiteSpace:'nowrap', transition:'all 0.2s' },
  dropdown:     { position:'absolute', top:'calc(100% + 6px)', left:0, right:0, background:'rgba(20,25,45,0.97)', border:'1px solid rgba(255,255,255,0.15)', borderRadius:'12px', backdropFilter:'blur(16px)', zIndex:200, overflow:'hidden', boxShadow:'0 12px 32px rgba(0,0,0,0.4)', animation:'slideDown 0.2s ease' },
  dropdownLabel:{ fontSize:'11px', fontWeight:'700', color:'rgba(255,255,255,0.4)', textTransform:'uppercase', letterSpacing:'1px', padding:'10px 16px 4px' },
  suggestion:   { display:'block', width:'100%', padding:'10px 16px', background:'none', border:'none', color:'rgba(255,255,255,0.85)', fontFamily:'inherit', fontSize:'14px', cursor:'pointer', textAlign:'left', transition:'background 0.15s' },
}

export default SearchBar