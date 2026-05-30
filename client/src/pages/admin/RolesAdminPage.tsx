import { useState, useEffect, useCallback } from 'react'
import { rolesService } from '../../services/roles.service'
import { permissionsService } from '../../services/permissions.service'
import type { Role, Permission } from '../../types/api'

export default function RolesAdminPage() {
  const [roles, setRoles] = useState<Role[]>([])
  const [permissions, setPermissions] = useState<Permission[]>([])
  const [editingRole, setEditingRole] = useState<Role | null>(null)
  const [newRoleName, setNewRoleName] = useState('')
  const [selectedRole, setSelectedRole] = useState<Role | null>(null)
  const [rolePermissionIds, setRolePermissionIds] = useState<number[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadRoles = useCallback(async () => {
    try {
      setError('')
      const { data } = await rolesService.getAll()
      setRoles(data)
    } catch {
      setError('Error al cargar roles')
    }
  }, [])

  const loadPermissions = useCallback(async () => {
    try {
      const { data } = await permissionsService.getAll()
      setPermissions(data)
    } catch {
      // ignore
    }
  }, [])

  const loadRolePermissions = useCallback(async (roleId: number) => {
    try {
      const { data } = await rolesService.getPermissions(roleId)
      setRolePermissionIds(data.map(p => p.id))
    } catch {
      setRolePermissionIds([])
    }
  }, [])

  useEffect(() => {
    Promise.all([loadRoles(), loadPermissions()]).finally(() => setLoading(false))
  }, [loadRoles, loadPermissions])

  const handleCreate = async () => {
    if (!newRoleName.trim()) return
    try {
      setError('')
      await rolesService.create({ name: newRoleName.trim() })
      setNewRoleName('')
      await loadRoles()
    } catch {
      setError('Error al crear rol')
    }
  }

  const handleUpdate = async () => {
    if (!editingRole) return
    try {
      setError('')
      await rolesService.update(editingRole.id, { name: editingRole.name })
      setEditingRole(null)
      await loadRoles()
    } catch {
      setError('Error al actualizar rol')
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('¿Eliminar este rol?')) return
    try {
      setError('')
      await rolesService.delete(id)
      if (selectedRole?.id === id) {
        setSelectedRole(null)
        setRolePermissionIds([])
      }
      await loadRoles()
    } catch {
      setError('Error al eliminar rol')
    }
  }

  const handleSavePermissions = async () => {
    if (!selectedRole) return
    try {
      setError('')
      await rolesService.setPermissions(selectedRole.id, rolePermissionIds)
    } catch {
      setError('Error al guardar permisos')
    }
  }

  const togglePermission = (permId: number) => {
    setRolePermissionIds(prev =>
      prev.includes(permId) ? prev.filter(id => id !== permId) : [...prev, permId]
    )
  }

  const selectRole = (role: Role) => {
    setSelectedRole(role)
    loadRolePermissions(role.id)
  }

  if (loading) return <section className="page"><p>Cargando...</p></section>

  return (
    <section className="page">
      <h1>Administrar Roles</h1>

      {error && <p className="error-message">{error}</p>}

      <div className="admin-two-col">
        <div className="admin-col">
          <div className="admin-card">
            <h2>Crear Rol</h2>
            <div className="admin-form-row">
              <input
                type="text"
                placeholder="Nombre del rol"
                value={newRoleName}
                onChange={e => setNewRoleName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleCreate()}
              />
              <button onClick={handleCreate} disabled={!newRoleName.trim()}>Crear</button>
            </div>
          </div>

          <div className="admin-card">
            <h2>Roles Existentes</h2>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {roles.map(role => (
                  <tr key={role.id} className={selectedRole?.id === role.id ? 'selected' : ''}>
                    <td>{role.id}</td>
                    <td>
                      {editingRole?.id === role.id ? (
                        <input
                          type="text"
                          value={editingRole.name}
                          onChange={e => setEditingRole({ ...editingRole, name: e.target.value })}
                          onKeyDown={e => e.key === 'Enter' && handleUpdate()}
                          autoFocus
                        />
                      ) : (
                        role.name
                      )}
                    </td>
                    <td className="actions">
                      {editingRole?.id === role.id ? (
                        <>
                          <button className="btn-sm" onClick={handleUpdate}>Guardar</button>
                          <button className="btn-sm btn-secondary" onClick={() => setEditingRole(null)}>Cancelar</button>
                        </>
                      ) : (
                        <>
                          <button className="btn-sm" onClick={() => setEditingRole(role)}>Editar</button>
                          <button className="btn-sm btn-secondary" onClick={() => handleDelete(role.id)}>Eliminar</button>
                          <button className="btn-sm" onClick={() => selectRole(role)}>
                            {selectedRole?.id === role.id ? 'Cerrar' : 'Permisos'}
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
                {roles.length === 0 && (
                  <tr><td colSpan={3}>No hay roles</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {selectedRole && (
          <div className="admin-col">
            <div className="admin-card">
              <h2>Permisos: {selectedRole.name}</h2>
              <div className="permission-grid">
                {permissions.map(perm => (
                  <label key={perm.id} className="permission-checkbox">
                    <input
                      type="checkbox"
                      checked={rolePermissionIds.includes(perm.id)}
                      onChange={() => togglePermission(perm.id)}
                    />
                    {perm.name}
                  </label>
                ))}
                {permissions.length === 0 && <p>No hay permisos disponibles</p>}
              </div>
              <button className="btn-primary" onClick={handleSavePermissions} style={{ marginTop: '1rem' }}>
                Guardar Permisos
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
