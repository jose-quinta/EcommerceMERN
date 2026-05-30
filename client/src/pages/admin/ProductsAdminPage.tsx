import { useState, useEffect, useCallback } from 'react'
import { productsService } from '../../services/products.service'
import { categoriesService } from '../../services/categories.service'
import { subcategoriesService } from '../../services/subcategories.service'
import type { Product, Category, SubCategory, ProductStatus } from '../../types/api'

const statuses: ProductStatus[] = ['active', 'inactive', 'draft']

const emptyForm = { name: '', description: '', price: 0, stock: 0, imageUrl: '', sku: '', status: 'active' as ProductStatus, subCategoryId: 0 }

export default function ProductsAdminPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [subcategories, setSubcategories] = useState<SubCategory[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editing, setEditing] = useState<Product | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [selectedCategoryId, setSelectedCategoryId] = useState(0)

  const load = useCallback(async () => {
    try {
      setError('')
      const [prodRes, catRes, subRes] = await Promise.all([
        productsService.getAll(),
        categoriesService.getAll(),
        subcategoriesService.getAll(),
      ])
      setProducts(prodRes.data)
      setCategories(catRes.data)
      setSubcategories(subRes.data)
    } catch {
      setError('Error al cargar datos')
    }
  }, [])

  useEffect(() => { load().finally(() => setLoading(false)) }, [load])

  const resetForm = () => {
    setForm(emptyForm)
    setEditing(null)
    setSelectedCategoryId(0)
  }

  const filteredSubcategories = subcategories.filter(s =>
    selectedCategoryId ? s.categoryId === selectedCategoryId : true
  )

  const handleCreate = async () => {
    if (!form.name.trim() || !form.subCategoryId || !form.price) return
    try {
      setError('')
      await productsService.create({
        name: form.name.trim(),
        description: form.description.trim() || undefined,
        price: Number(form.price),
        stock: Number(form.stock),
        imageUrl: form.imageUrl.trim() || undefined,
        sku: form.sku.trim() || undefined,
        status: form.status,
        subCategoryId: form.subCategoryId,
      })
      resetForm()
      await load()
    } catch { setError('Error al crear producto') }
  }

  const handleUpdate = async () => {
    if (!editing || !form.name.trim() || !form.subCategoryId || !form.price) return
    try {
      setError('')
      await productsService.update(editing.id, {
        name: form.name.trim(),
        description: form.description.trim() || undefined,
        price: Number(form.price),
        stock: Number(form.stock),
        imageUrl: form.imageUrl.trim() || undefined,
        sku: form.sku.trim() || undefined,
        status: form.status,
        subCategoryId: form.subCategoryId,
      })
      resetForm()
      await load()
    } catch { setError('Error al actualizar producto') }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('¿Eliminar este producto?')) return
    try {
      setError('')
      await productsService.delete(id)
      await load()
    } catch { setError('Error al eliminar producto') }
  }

  const startEdit = (prod: Product) => {
    setEditing(prod)
    const sub = subcategories.find(s => s.id === prod.subCategoryId)
    setSelectedCategoryId(sub?.categoryId ?? 0)
    setForm({
      name: prod.name,
      description: prod.description ?? '',
      price: Number(prod.price),
      stock: prod.stock,
      imageUrl: prod.imageUrl ?? '',
      sku: prod.sku ?? '',
      status: prod.status,
      subCategoryId: prod.subCategoryId,
    })
  }

  if (loading) return <section className="page"><div className="page-loader">Cargando...</div></section>

  return (
    <section className="page">
      <h1>Productos</h1>
      {error && <p className="error-message">{error}</p>}

      <div className="admin-card">
        <h2>{editing ? 'Editar Producto' : 'Nuevo Producto'}</h2>
        <div className="product-form-grid">
          <input type="text" placeholder="Nombre *" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <input type="text" placeholder="SKU" value={form.sku} onChange={e => setForm({ ...form, sku: e.target.value })} />
          <input type="number" placeholder="Precio *" value={form.price || ''} onChange={e => setForm({ ...form, price: Number(e.target.value) })} />
          <input type="number" placeholder="Stock" value={form.stock} onChange={e => setForm({ ...form, stock: Number(e.target.value) })} />

          <select value={selectedCategoryId} onChange={e => { setSelectedCategoryId(Number(e.target.value)); setForm({ ...form, subCategoryId: 0 }) }}>
            <option value={0}>Categoría *</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>

          <select value={form.subCategoryId} onChange={e => setForm({ ...form, subCategoryId: Number(e.target.value) })} disabled={!selectedCategoryId}>
            <option value={0}>Subcategoría *</option>
            {filteredSubcategories.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>

          <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value as ProductStatus })}>
            {statuses.map(s => <option key={s} value={s}>{s}</option>)}
          </select>

          <input type="text" placeholder="URL de imagen" value={form.imageUrl} onChange={e => setForm({ ...form, imageUrl: e.target.value })} />
        </div>
        <div className="product-form-actions">
          <input type="text" placeholder="Descripción" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} style={{ flex: 1 }} />
          {editing ? (
            <>
              <button onClick={handleUpdate} disabled={!form.name.trim() || !form.subCategoryId || !form.price}>Guardar</button>
              <button className="btn-sm btn-secondary" onClick={resetForm}>Cancelar</button>
            </>
          ) : (
            <button onClick={handleCreate} disabled={!form.name.trim() || !form.subCategoryId || !form.price}>Crear</button>
          )}
        </div>
      </div>

      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Estado</th>
              <th>SKU</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>${Number(p.price).toFixed(2)}</td>
                <td>{p.stock}</td>
                <td><span className={`status-badge status-${p.status}`}>{p.status}</span></td>
                <td>{p.sku ?? '—'}</td>
                <td className="actions">
                  <button className="btn-sm" onClick={() => startEdit(p)}>Editar</button>
                  <button className="btn-sm btn-secondary" onClick={() => handleDelete(p.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
            {products.length === 0 && <tr><td colSpan={7}>No hay productos</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  )
}
