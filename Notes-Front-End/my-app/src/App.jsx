import React, { useState } from 'react'
import Login from './components/Login'
import Register from './components/Register'
import Notes from './components/Notes'
export default function App() {
const [view, setView] = useState(localStorage.getItem('token') ? 'notes' :
'login')
const onLoggedIn = () => setView('notes')
const onLogout = () => { localStorage.removeItem('token');
setView('login') }
return (
<div className="container">
<header>
<h1>Notes</h1>
{view === 'notes' && <button onClick={onLogout}>Logout</button>}
</header>
<nav>
{view !== 'notes' && (
<>
<button onClick={() => setView('login')}>Login</button>
<button onClick={() => setView('register')}>Register</button>

</>
)}
</nav>
<main>
{view === 'login' && <Login onLoggedIn={onLoggedIn} />}
{view === 'register' && <Register onRegistered={() =>
setView('login')} />}
{view === 'notes' && <Notes />}
</main>
</div>
)
}
