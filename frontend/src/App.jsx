import { useEffect, useState } from 'react'

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const apiUrl = import.meta.env.VITE_API_URL

  useEffect(() => {
    let isMounted = true
    const controller = new AbortController()

    async function load() {
      try {
        setLoading(true)
        setError(null)
        const res = await fetch(`${apiUrl}/products`, { signal: controller.signal })
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`)
        }
        const data = await res.json()
        if (isMounted) setProducts(Array.isArray(data) ? data : [])
      } catch (err) {
        if (err.name !== 'AbortError') {
          if (isMounted) setError(err.message || 'Error al cargar productos')
        }
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    if (apiUrl) {
      load()
    } else {
      setLoading(false)
      setError('VITE_API_URL no está definida')
    }

    return () => {
      isMounted = false
      controller.abort()
    }
  }, [apiUrl])

  const styles = {
    container: {
      maxWidth: 720,
      margin: '2rem auto',
      padding: '0 1rem',
      fontFamily:
        "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', 'Apple Color Emoji', 'Segoe UI Emoji'",
      lineHeight: 1.5,
    },
    header: { marginBottom: '1rem' },
    api: { color: '#555', fontSize: 14, wordBreak: 'break-all' },
    list: { listStyle: 'none', padding: 0, marginTop: '1rem' },
    item: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0.75rem 1rem',
      border: '1px solid #eee',
      borderRadius: 8,
      marginBottom: 8,
      background: '#fff',
      boxShadow: '0 1px 2px rgba(0,0,0,0.04)'
    },
    name: { fontWeight: 600 },
    price: { fontVariantNumeric: 'tabular-nums', color: '#0a7' },
    error: { color: '#c00', background: '#fee', padding: '0.75rem 1rem', borderRadius: 8 },
    muted: { color: '#777' }
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Productos</h1>

      <div style={styles.api}>API: {apiUrl || '(no definida)'}</div>

      {loading && <p className="loading">Cargando productos…</p>}
      {error && <p style={styles.error}>Error: {error}</p>}

      {!loading && !error && (
        products.length ? (
          <ul style={styles.list}>
            {products.map((p, idx) => {
              const key = p?.id ?? p?._id ?? idx
              const name = p?.name ?? p?.title ?? 'Sin nombre'
              const price = p?.price
              const priceLabel =
                typeof price === 'number'
                  ? price.toLocaleString(undefined, { style: 'currency', currency: 'USD' })
                  : (price ?? '—')
              return (
                <li key={key} style={styles.item}>
                  <span style={styles.name}>{name}</span>
                  <span style={styles.price}>{priceLabel}</span>
                </li>
              )
            })}
          </ul>
        ) : (
          <p style={styles.muted}>No hay productos para mostrar.</p>
        )
      )}
    </div>
  )
}

export default App
