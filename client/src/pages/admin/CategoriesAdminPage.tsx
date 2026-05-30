import { useState, useEffect, useCallback } from 'react'
import { categoriesService } from '../../services/categories.service'
import type { Category } from '../../types/api'

export default function CategoriesAdminPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editing, setEditing] = useState<Category | null>(null)
  const [form, setForm] = useState({ name: '', description: '' })

  const load = useCallback(async () => {
    try {
      setError('')
      const { data } = await categoriesService.getAll()
      setCategories(data)
    } catch {
      setError('Error al cargar categorías')
    }
  }, [])

  useEffect(() => { load().finally(() => setLoading(false)) }, [load])

  const resetForm = () => { setForm({ name: '', description: '' }); setEditing(null) }

  const handleCreate = async () => {
    if (!form.name.trim()) return
    try {
      setError('')
      await categoriesService.create({ name: form.name.trim(), description: form.description.trim() || undefined })
      resetForm()
      await load()
    } catch { setError('Error al crear categoría') }
  }

  const handleUpdate = async () => {
    if (!editing || !form.name.trim()) return
    try {
      setError('')
      await categoriesService.update(editing.id, { name: form.name.trim(), description: form.description.trim() || undefined })
      resetForm()
      await load()
    } catch { setError('Error al actualizar categoría') }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('¿Eliminar esta categoría?')) return
    try {
      setError('')
      await categoriesService.delete(id)
      await load()
    } catch { setError('Error al eliminar categoría') }
  }

  const startEdit = (cat: Category) => {
    setEditing(cat)
    setForm({ name: cat.name, description: cat.description ?? '' })
  }

  if (loading) return <section className="page"><div className="page-loader">Cargando...</div></section>

  return (
    <section className="page">
      <h1>Categorías</h1>
      {error && <p className="error-message">{error}</p>}

      <div className="admin-card">
        <h2>{editing ? 'Editar Categoría' : 'Nueva Categoría'}</h2>
        <div className="admin-form-row">
          <input
            type="text" placeholder="Nombre"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            onKeyDown={e => e.key === 'Enter' && (editing ? handleUpdate() : handleCreate())}
          />
          <input
            type="text" placeholder="Descripción (opcional)"
            value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
            onKeyDown={e => e.key === 'Enter' && (editing ? handleUpdate() : handleCreate())}
          />
          {editing ? (
            <>
              <button onClick={handleUpdate} disabled={!form.name.trim()}>Guardar</button>
              <button className="btn-sm btn-secondary" onClick={resetForm}>Cancelar</button>
            </>
          ) : (
            <button onClick={handleCreate} disabled={!form.name.trim()}>Crear</button>
          )}
        </div>
      </div>

      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {categories.map(cat => (
              <tr key={cat.id}>
                <td>{cat.id}</td>
                <td>{cat.name}</td>
                <td>{cat.description ?? '—'}</td>
                <td className="actions">
                  <button className="btn-sm" onClick={() => startEdit(cat)}>Editar</button>
                  <button className="btn-sm btn-secondary" onClick={() => handleDelete(cat.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
            {categories.length === 0 && <tr><td colSpan={4}>No hay categorías</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  )
}
