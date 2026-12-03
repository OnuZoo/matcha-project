import { useEffect, useState } from 'react'
import { api } from '../lib/api'

/**
 * GET data dari API dengan state loading dan error.
 *   const { data, loading, error } = useFetch('/api/profil/')
 * Ganti path (mis. ?page=2) otomatis memuat ulang.
 */
export function useFetch(path) {
  const [result, setResult] = useState({ path: null, data: null, error: null })

  useEffect(() => {
    const controller = new AbortController()
    api(path, { signal: controller.signal })
      .then((data) => setResult({ path, data, error: null }))
      .catch((error) => {
        if (!controller.signal.aborted) setResult({ path, data: null, error })
      })
    return () => controller.abort()
  }, [path])

  const ready = result.path === path
  return {
    data: ready ? result.data : null,
    error: ready ? result.error : null,
    loading: !ready,
  }
}
