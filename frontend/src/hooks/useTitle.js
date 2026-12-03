import { useEffect } from 'react'
import { SITE } from '../config'

// Judul tab per halaman (syarat B3). useTitle('Profil') -> "Profil | Nama PRM/AUM"
export function useTitle(judul) {
  useEffect(() => {
    document.title = judul ? `${judul} | ${SITE.singkat}` : SITE.nama
  }, [judul])
}
