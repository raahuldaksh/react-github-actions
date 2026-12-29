import { useState } from 'react'
import Login from './components/Login.jsx'
import Register from './components/Register.jsx'

function App() {
  const [page, setPage] = useState('login')

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      {page === 'login' ? (
        <Login onRegister={() => setPage('register')} />
      ) : (
        <Register onLogin={() => setPage('login')} />
      )}
    </main>
  )
}

export default App
