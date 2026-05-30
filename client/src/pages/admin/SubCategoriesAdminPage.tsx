import { useState, useEffect, useCallback } from 'react'
import { categoriesService } from '../../services/categories.service'
import { subcategoriesService } from '../../services/subcategories.service'
import type { SubCategory, Category } from '../../types/api'

export default function SubCategoriesAdminPage() {
  const [subcategories, setSubcategories] = useState<SubCategory[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editing, setEditing] = useState<SubCategory | null>(null)
  const [form, setForm] = useState({ name: '', description: '', categoryId: 0 })

  const load = useCallback(async () => {
    try {
      setError('')
      const [subRes, catRes] = await Promise.all([
        subcategoriesService.getAll(),
        categoriesService.getAll(),
      ])
      setSubcategories(subRes.data)
      setCategories(catRes.data)
    } catch {
      setError('Error al cargar datos')
    }
  }, [])

  useEffect(() => { load().finally(() => setLoading(false)) }, [load])

  const resetForm = () => { setForm({ name: '', description: '', categoryId: categories[0]?.id ?? 0 }); setEditing(null) }

  const handleCreate = async () => {
    if (!form.name.trim() || !form.categoryId) return
    try {
      setError('')
      await subcategoriesService.create({ name: form.name.trim(), description: form.description.trim() || undefined, categoryId: form.categoryId })
      resetForm()
      await load()
    } catch { setError('Error al crear subcategoría') }
  }

  const handleUpdate = async () => {
    if (!editing || !form.name.trim() || !form.categoryId) return
    try {
      setError('')
      await subcategoriesService.update(editing.id, { name: form.name.trim(), description: form.description.trim() || undefined, categoryId: form.categoryId })
      resetForm()
      await load()
    } catch { setError('Error al actualizar subcategoría') }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('¿Eliminar esta subcategoría?')) return
    try {
      setError('')
      await subcategoriesService.delete(id)
      await load()
    } catch { setError('Error al eliminar subcategoría') }
  }

  const startEdit = (sub: SubCategory) => {
    setEditing(sub)
    setForm({ name: sub.name, description: sub.description ?? '', categoryId: sub.categoryId })
  }

  const getCategoryName = (id: number) => categories.find(c => c.id === id)?.name ?? '—'

  if (loading) return <section className="page"><div className="page-loader">Cargando...</div></section>

  return (
    <section className="page">
      <h1>Subcategorías</h1>
      {error && <p className="error-message">{error}</p>}

      <div className="admin-card">
        <h2>{editing ? 'Editar Subcategoría' : 'Nueva Subcategoría'}</h2>
        <div className="admin-form-row">
          <input
            type="text" placeholder="Nombre"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
          />
          <input
            type="text" placeholder="Descripción (opcional)"
            value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
          />
          <select
            value={form.categoryId}
            onChange={e => setForm({ ...form, categoryId: Number(e.target.value) })}
          >
            <option value={0} disabled>Seleccionar categoría</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
          {editing ? (
            <>
              <button onClick={handleUpdate} disabled={!form.name.trim() || !form.categoryId}>Guardar</button>
              <button className="btn-sm btn-secondary" onClick={resetForm}>Cancelar</button>
            </>
          ) : (
            <button onClick={handleCreate} disabled={!form.name.trim() || !form.categoryId}>Crear</button>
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
              <th>Categoría</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {subcategories.map(sub => (
              <tr key={sub.id}>
                <td>{sub.id}</td>
                <td>{sub.name}</td>
                <td>{sub.description ?? '—'}</td>
                <td>{getCategoryName(sub.categoryId)}</td>
                <td className="actions">
                  <button className="btn-sm" onClick={() => startEdit(sub)}>Editar</button>
                  <button className="btn-sm btn-secondary" onClick={() => handleDelete(sub.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
            {subcategories.length === 0 && <tr><td colSpan={5}>No hay subcategorías</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  )
}
