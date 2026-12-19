import { useEffect, useRef, useState } from 'react'

const DUKUNG = typeof window !== 'undefined' && 'IntersectionObserver' in window
const KURANGI_GERAK =
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

// "69 Siswa" -> awalan "", angka 69, akhiran " Siswa". Nilai tanpa angka ("B") tampil apa adanya.
function urai(nilai) {
  const m = String(nilai).match(/^(\D*?)(\d{1,3}(?:\.\d{3})+|\d+)(.*)$/)
  if (!m) return null
  return { awal: m[1], angka: Number(m[2].replace(/\./g, '')), akhir: m[3] }
}

/** Angka yang menghitung naik saat terlihat di layar. */
export default function Counter({ nilai }) {
  const u = urai(nilai)
  const ada = u !== null
  const target = u?.angka ?? 0
  const ref = useRef(null)
  const [n, setN] = useState(!DUKUNG || KURANGI_GERAK ? target : 0)

  useEffect(() => {
    const el = ref.current
    if (!ada || !el || !DUKUNG || KURANGI_GERAK) return
    let raf = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const mulai = performance.now()
      const durasi = 1600
      const langkah = (t) => {
        const p = Math.min(1, Math.max(0, (t - mulai) / durasi))
        setN(Math.round(target * (1 - Math.pow(1 - p, 4))))
        if (p < 1) raf = requestAnimationFrame(langkah)
      }
      raf = requestAnimationFrame(langkah)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [ada, target])

  if (!u) return <strong ref={ref}>{nilai}</strong>
  return (
    <strong ref={ref}>
      {u.awal}
      {n.toLocaleString('id-ID')}
      {u.akhir.trim() && <small>{u.akhir.startsWith('+') ? u.akhir : ` ${u.akhir.trim()}`}</small>}
    </strong>
  )
}
