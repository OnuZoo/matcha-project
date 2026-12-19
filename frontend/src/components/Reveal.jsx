import { useEffect, useRef, useState } from 'react'

const DUKUNG = typeof window !== 'undefined' && 'IntersectionObserver' in window

/**
 * Memunculkan isi dengan animasi saat digulir ke layar.
 *   <Reveal delay={120} variant="kiri">...</Reveal>   variant: '' | 'kiri' | 'kanan' | 'zoom'
 */
export default function Reveal({ as: Tag = 'div', delay = 0, variant = '', className = '', children, style, ...rest }) {
  const ref = useRef(null)
  const [tampil, setTampil] = useState(!DUKUNG)

  useEffect(() => {
    const el = ref.current
    if (!el || !DUKUNG) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setTampil(true)
          io.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${variant} ${tampil ? 'in' : ''} ${className}`.trim()}
      style={{ '--d': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
