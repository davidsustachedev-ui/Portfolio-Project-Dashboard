//test//
'use client'

import { useEffect, useState } from 'react'

type Project = {
  id: string
  title: string
  description: string
  created_at: string
}

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  useEffect(() => {
    fetch('/api/projects')
      .then(res => res.json())
      .then(data => setProjects(data))
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    const res = await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description })
    })

    const newProject = await res.json()
    setProjects([newProject[0], ...projects])

    setTitle('')
    setDescription('')
  }

  return (
    <main className="min-h-screen p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Portfolio Projects</h1>

      <form onSubmit={handleSubmit} className="mb-6 space-y-3">
        <input
          className="w-full border p-2"
          placeholder="Project title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />
        <textarea
          className="w-full border p-2"
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />
        <button className="bg-black text-white px-4 py-2">
          Add Project
        </button>
      </form>

      <ul className="space-y-3">
        {projects.map(project => (
          <li key={project.id} className="border p-3">
            <h2 className="font-semibold">{project.title}</h2>
            <p className="text-sm text-gray-600">{project.description}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}
