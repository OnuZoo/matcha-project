import { useState } from 'react'

/** <img> dengan gambar cadangan (contoh) bila src kosong atau gagal dimuat. */
export default function Gambar({ src, cadangan, alt = '', ...rest }) {
  const [gagal, setGagal] = useState(null)
  const pakai = !src || gagal === src ? cadangan : src
  return <img src={pakai} alt={alt} loading="lazy" decoding="async" onError={() => setGagal(src)} {...rest} />
}
