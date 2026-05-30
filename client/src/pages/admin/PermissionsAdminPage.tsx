import { useState, useEffect, useCallback } from 'react'
import { permissionsService } from '../../services/permissions.service'
import type { Permission } from '../../types/api'

export default function PermissionsAdminPage() {
  const [permissions, setPermissions] = useState<Permission[]>([])
  const [editingPermission, setEditingPermission] = useState<Permission | null>(null)
  const [newPermissionName, setNewPermissionName] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadPermissions = useCallback(async () => {
    try {
      setError('')
      const { data } = await permissionsService.getAll()
      setPermissions(data)
    } catch {
      setError('Error al cargar permisos')
    }
  }, [])

  useEffect(() => {
    loadPermissions().finally(() => setLoading(false))
  }, [loadPermissions])

  const handleCreate = async () => {
    if (!newPermissionName.trim()) return
    try {
      setError('')
      await permissionsService.create({ name: newPermissionName.trim() })
      setNewPermissionName('')
      await loadPermissions()
    } catch {
      setError('Error al crear permiso')
    }
  }

  const handleUpdate = async () => {
    if (!editingPermission) return
    try {
      setError('')
      await permissionsService.update(editingPermission.id, { name: editingPermission.name })
      setEditingPermission(null)
      await loadPermissions()
    } catch {
      setError('Error al actualizar permiso')
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('¿Eliminar este permiso?')) return
    try {
      setError('')
      await permissionsService.delete(id)
      await loadPermissions()
    } catch {
      setError('Error al eliminar permiso')
    }
  }

  if (loading) return <section className="page"><p>Cargando...</p></section>

  return (
    <section className="page">
      <h1>Administrar Permisos</h1>

      {error && <p className="error-message">{error}</p>}

      <div className="admin-card">
        <h2>Crear Permiso</h2>
        <div className="admin-form-row">
          <input
            type="text"
            placeholder="Nombre del permiso"
            value={newPermissionName}
            onChange={e => setNewPermissionName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleCreate()}
          />
          <button onClick={handleCreate} disabled={!newPermissionName.trim()}>Crear</button>
        </div>
      </div>

      <div className="admin-card">
        <h2>Permisos Existentes</h2>
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {permissions.map(perm => (
              <tr key={perm.id}>
                <td>{perm.id}</td>
                <td>
                  {editingPermission?.id === perm.id ? (
                    <input
                      type="text"
                      value={editingPermission.name}
                      onChange={e => setEditingPermission({ ...editingPermission, name: e.target.value })}
                      onKeyDown={e => e.key === 'Enter' && handleUpdate()}
                      autoFocus
                    />
                  ) : (
                    perm.name
                  )}
                </td>
                <td className="actions">
                  {editingPermission?.id === perm.id ? (
                    <>
                      <button className="btn-sm" onClick={handleUpdate}>Guardar</button>
                      <button className="btn-sm btn-secondary" onClick={() => setEditingPermission(null)}>Cancelar</button>
                    </>
                  ) : (
                    <>
                      <button className="btn-sm" onClick={() => setEditingPermission(perm)}>Editar</button>
                      <button className="btn-sm btn-secondary" onClick={() => handleDelete(perm.id)}>Eliminar</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
            {permissions.length === 0 && (
              <tr><td colSpan={3}>No hay permisos</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
