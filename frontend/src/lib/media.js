import { API_BASE } from '../config'

export function urlMedia(src, cadangan = '') {
  const nilai = String(src ?? '').trim()
  if (!nilai) return cadangan
  if (/^(https?:\/\/|data:|blob:)/i.test(nilai)) return nilai
  if (nilai.startsWith('/media/')) {
    const base = String(API_BASE || '').replace(/\/+$/, '')
    return base ? `${base}${nilai}` : nilai
  }
  return nilai
}
