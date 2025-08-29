import React, { useState } from 'react'
import { login } from '../api'
export default function Login({ onLoggedIn }) {
const [username, setUsername] = useState('')
const [password, setPassword] = useState('')
const [error, setError] = useState('')
async function submit(e) {
e.preventDefault()
setError('')
try {
const { data } = await login(username, password)
localStorage.setItem('token', data.token)
onLoggedIn()
} catch (err) {
setError('Invalid credentials')
}
}
return (
<form onSubmit={submit} className="card">
<h2>Login</h2>
{error && <div className="error">{error}</div>}
<input placeholder="Username" value={username} onChange={e =>
setUsername(e.target.value)} />
<input type="password" placeholder="Password" value={password}
onChange={e => setPassword(e.target.value)} />
<button type="submit">Login</button>
</form>
)
}