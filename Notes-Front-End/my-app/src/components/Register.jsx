import React, { useState } from 'react'
import { registerUser } from '../api'
export default function Register({ onRegistered }) {
const [username, setUsername] = useState('')
const [password, setPassword] = useState('')
const [msg, setMsg] = useState('')
async function submit(e) {
e.preventDefault()
const { status } = await registerUser(username, password)
if (status === 200) { setMsg('Registered!'); onRegistered() }
}
return (
<form onSubmit={submit} className="card">
<h2>Register</h2>
{msg && <div className="ok">{msg}</div>}
<input placeholder="Username" value={username} onChange={e =>
setUsername(e.target.value)} />
<input type="password" placeholder="Password" value={password}
onChange={e => setPassword(e.target.value)} />
<button type="submit">Create account</button>
</form>
)
}