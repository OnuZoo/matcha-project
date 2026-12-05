// Penyimpanan token login.
// sessionStorage: hilang saat tab ditutup. Risiko: bisa dibaca skrip jahat
// bila ada celah XSS. Jelaskan pilihan ini di README (syarat B2).
const KEY = 'access_token'

export const getToken = () => sessionStorage.getItem(KEY)
export const setToken = (token) => sessionStorage.setItem(KEY, token)
export const clearToken = () => sessionStorage.removeItem(KEY)
