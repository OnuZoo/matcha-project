import { clearToken, getToken } from './auth'

const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

export class ApiError extends Error {
  // status 0 = request gagal sebelum ada respons (API mati / CORS / offline)
  // data   = isi JSON error dari DRF, mis. { email: ['Email tidak valid.'] }
  constructor(status, data, message) {
    super(message)
    this.status = status
    this.data = data
  }
}

/**
 * Panggil API Django.
 *   api('/api/berita/?page=2')
 *   api('/api/pesan/', { method: 'POST', body: { nama: 'Budi' } })
 *   api('/api/kelola/berita/', { auth: true })
 * body boleh objek biasa (dikirim sebagai JSON) atau FormData (upload gambar).
 */
export async function api(path, { method = 'GET', body, auth = false, signal } = {}) {
  if (!API_URL) {
    throw new ApiError(0, null, 'VITE_API_URL belum diatur. Salin .env.example ke .env.')
  }

  const headers = {}
  const isForm = body instanceof FormData
  if (body && !isForm) headers['Content-Type'] = 'application/json'
  if (auth) {
    const token = getToken()
    if (token) headers.Authorization = `Bearer ${token}`
  }

  let res
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
      signal,
    })
  } catch (err) {
    if (err.name === 'AbortError') throw err
    throw new ApiError(0, null, 'API tidak dapat dihubungi.')
  }

  const data = res.status === 204 ? null : await res.json().catch(() => null)

  if (!res.ok) {
    if (auth && res.status === 401) clearToken() // token kedaluwarsa/salah
    throw new ApiError(res.status, data, data?.detail || `Permintaan gagal (${res.status}).`)
  }
  return data
}
