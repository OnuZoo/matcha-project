import { Navigate, Outlet } from 'react-router-dom'
import { getToken } from '../lib/auth'

// Halaman di dalamnya hanya bisa dibuka setelah login (syarat B2).
export default function ProtectedRoute() {
  return getToken() ? <Outlet /> : <Navigate to="/masuk" replace />
}
