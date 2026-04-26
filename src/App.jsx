import { useState } from 'react'
import Auth from './pages/Auth'
import Home from './pages/Home'
import './App.css'

export default function App() {
  const [user, setUser] = useState(null)

  return user
    ? <Home user={user} onLogout={() => setUser(null)} />
    : <Auth onLogin={(u) => setUser(u)} />
}
