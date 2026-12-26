import { useEffect } from "react";
import { SITE } from "../config";

const DESKRIPSI =
  "Website SMP Muhammadiyah 3 Sukolilo, Pati: profil, layanan, berita, dan agenda sekolah.";

// Judul tab dan meta deskripsi per halaman (syarat B3).
// useTitle('Profil', 'Sejarah sekolah.') -> "Profil | SMP Muga Sukolilo"
export function useTitle(judul, deskripsi = DESKRIPSI) {
  useEffect(() => {
    document.title = judul ? `${judul} | ${SITE.singkat}` : SITE.nama;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", deskripsi);
  }, [judul, deskripsi]);
}
