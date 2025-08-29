import React, { useEffect, useState } from 'react'
import { listNotes, createNote, updateNote, deleteNote } from '../api'
export default function Notes() {
const [notes, setNotes] = useState([])
const [title, setTitle] = useState('')
const [content, setContent] = useState('')
const [error, setError] = useState('')
async function load() {
const { data } = await listNotes()
setNotes(data)
}
useEffect(() => { load() }, [])
async function add(e) {
e.preventDefault()
setError('')
20
const { data } = await createNote(title, content)
setNotes([data, ...notes])
setTitle(''); setContent('')
}
async function save(n) {
try {
const { data } = await updateNote(n.id, n.title, n.content, n.version)
setNotes(notes.map(x => x.id === n.id ? data : x))
} catch (e) {
setError('Update conflict. Please refresh to get latest version.')
}
}
async function remove(id) {
await deleteNote(id)
setNotes(notes.filter(n => n.id !== id))
}
return (
<div>
{error && <div className="error">{error}</div>}
<form onSubmit={add} className="card">
<input placeholder="Title" value={title} onChange={e =>
setTitle(e.target.value)} />
<textarea placeholder="Content" value={content} onChange={e =>
setContent(e.target.value)} />
<button type="submit">Add</button>
</form>
<ul className="list">
{notes.map(n => (
<li key={n.id} className="card">
<input value={n.title} onChange={e => setNotes(notes.map(x =>
x.id===n.id?{...x,title:e.target.value}:x))} />
<textarea value={n.content} onChange={e => setNotes(notes.map(x=> x.id===n.id?{...x,content:e.target.value}:x))} />
<div className="row">
<small>version: {n.version}</small>
<div>
<button onClick={() => save(n)}>Save</button>
<button onClick={() => remove(n.id)}>Delete</button>
</div>
</div>
</li>
))}
</ul>
</div>
)
}