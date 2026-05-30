import { useState, useEffect, useCallback } from 'react'
import { usersService } from '../../services/users.service'
import { rolesService } from '../../services/roles.service'
import type { User, Role } from '../../types/api'

export default function UsersAdminPage() {
  const [users, setUsers] = useState<User[]>([])
  const [roles, setRoles] = useState<Role[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [changingRole, setChangingRole] = useState<{ userId: number; roleId: number } | null>(null)

  const loadData = useCallback(async () => {
    try {
      setError('')
      const [usersRes, rolesRes] = await Promise.all([
        usersService.getAll(),
        rolesService.getAll(),
      ])
      setUsers(usersRes.data)
      setRoles(rolesRes.data)
    } catch {
      setError('Error al cargar datos')
    }
  }, [])

  useEffect(() => {
    loadData().finally(() => setLoading(false))
  }, [loadData])

  const handleRoleChange = async (userId: number, roleId: number) => {
    try {
      setError('')
      await usersService.update(userId, { roleId })
      setChangingRole(null)
      await loadData()
    } catch {
      setError('Error al cambiar rol')
    }
  }

  if (loading) return <section className="page"><p>Cargando...</p></section>

  return (
    <section className="page">
      <h1>Administrar Usuarios</h1>

      {error && <p className="error-message">{error}</p>}

      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Usuario</th>
              <th>Rol</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.username}</td>
                <td>{user.role?.name ?? 'Sin rol'}</td>
                <td className="actions">
                  {changingRole?.userId === user.id ? (
                    <div className="admin-form-row" style={{ gap: '0.5rem' }}>
                      <select
                        value={changingRole.roleId}
                        onChange={e => setChangingRole({ userId: user.id, roleId: Number(e.target.value) })}
                      >
                        <option value={0}>Sin rol</option>
                        {roles.map(role => (
                          <option key={role.id} value={role.id}>{role.name}</option>
                        ))}
                      </select>
                      <button className="btn-sm" onClick={() => handleRoleChange(user.id, changingRole.roleId)}>Guardar</button>
                      <button className="btn-sm btn-secondary" onClick={() => setChangingRole(null)}>Cancelar</button>
                    </div>
                  ) : (
                    <button className="btn-sm" onClick={() => setChangingRole({ userId: user.id, roleId: user.roleId ?? 0 })}>
                      Cambiar Rol
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr><td colSpan={4}>No hay usuarios</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
