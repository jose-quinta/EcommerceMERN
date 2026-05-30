import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '../contexts'
import { customersService } from '../services/customers.service'
import { addressesService } from '../services/addresses.service'
import type { Customer, Address } from '../types/api'

export default function ProfilePage() {
  const { user } = useAuth()
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [addresses, setAddresses] = useState<Address[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({ name: '', lastName: '', phone: '', dateBirth: '' })
  const [addressForm, setAddressForm] = useState<Partial<Address>>({})
  const [editingAddress, setEditingAddress] = useState<Address | null>(null)
  const [showAddressForm, setShowAddressForm] = useState(false)

  const load = useCallback(async () => {
    if (!user) return
    try {
      setError('')
      let cust: Customer
      try {
        const { data } = await customersService.getByUser(user.id)
        cust = data
      } catch {
        const { data } = await customersService.create({
          userId: user.id,
          name: user.username,
          lastName: user.username,
        })
        cust = data
      }
      setCustomer(cust)
      setForm({
        name: cust.name,
        lastName: cust.lastName,
        phone: cust.phone ?? '',
        dateBirth: cust.dateBirth ? cust.dateBirth.split('T')[0] : '',
      })

      const { data: addrs } = await addressesService.getByCustomer(cust.id)
      setAddresses(Array.isArray(addrs) ? addrs : [])
    } catch {
      setError('Error al cargar perfil')
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => { load() }, [load])

  const handleSaveProfile = async () => {
    if (!customer) return
    try {
      setSaving(true)
      setError('')
      await customersService.update(customer.id, {
        name: form.name,
        lastName: form.lastName,
        phone: form.phone || undefined,
        dateBirth: form.dateBirth || undefined,
      })
    } catch {
      setError('Error al guardar perfil')
    } finally {
      setSaving(false)
    }
  }

  const resetAddressForm = () => {
    setAddressForm({ street: '', city: '', state: '', zipCode: '', country: '' })
    setEditingAddress(null)
    setShowAddressForm(false)
  }

  const handleSaveAddress = async () => {
    if (!customer) return
    const { street, city, state, zipCode, country } = addressForm
    if (!street || !city || !state || !zipCode || !country) return

    try {
      setError('')
      if (editingAddress) {
        await addressesService.update(editingAddress.id, { street, city, state, zipCode, country })
      } else {
        await addressesService.create({ customerId: customer.id, street, city, state, zipCode, country })
      }
      resetAddressForm()
      const { data: addrs } = await addressesService.getByCustomer(customer.id)
      setAddresses(Array.isArray(addrs) ? addrs : [])
    } catch {
      setError('Error al guardar dirección')
    }
  }

  const handleDeleteAddress = async (id: number) => {
    if (!confirm('¿Eliminar esta dirección?')) return
    try {
      setError('')
      await addressesService.delete(id)
      setAddresses(prev => prev.filter(a => a.id !== id))
    } catch {
      setError('Error al eliminar dirección')
    }
  }

  const startEditAddress = (addr: Address) => {
    setEditingAddress(addr)
    setAddressForm({ street: addr.street, city: addr.city, state: addr.state, zipCode: addr.zipCode, country: addr.country })
    setShowAddressForm(true)
  }

  if (loading) return <section className="page"><div className="page-loader">Cargando...</div></section>

  return (
    <section className="page profile-page">
      <h1>Mi Perfil</h1>

      {error && <p className="error-message">{error}</p>}

      <div className="profile-grid">
        <div className="admin-card">
          <h2>Datos Personales</h2>
          <div className="profile-field">
            <label>Usuario</label>
            <input type="text" value={user?.username ?? ''} disabled />
          </div>
          <div className="profile-field">
            <label>Nombre</label>
            <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="profile-field">
            <label>Apellido</label>
            <input type="text" value={form.lastName} onChange={e => setForm({ ...form, lastName: e.target.value })} />
          </div>
          <div className="profile-field">
            <label>Teléfono</label>
            <input type="text" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+54 11 1234-5678" />
          </div>
          <div className="profile-field">
            <label>Fecha de Nacimiento</label>
            <input type="date" value={form.dateBirth} onChange={e => setForm({ ...form, dateBirth: e.target.value })} />
          </div>
          <button onClick={handleSaveProfile} disabled={saving} style={{ marginTop: '0.5rem' }}>
            {saving ? 'Guardando...' : 'Guardar Cambios'}
          </button>
        </div>

        <div className="admin-card">
          <div className="profile-address-header">
            <h2>Direcciones</h2>
            <button onClick={() => { resetAddressForm(); setShowAddressForm(true) }} disabled={showAddressForm}>
              + Agregar
            </button>
          </div>

          {showAddressForm && (
            <div className="address-form">
              <div className="profile-field">
                <label>Calle</label>
                <input type="text" value={addressForm.street ?? ''} onChange={e => setAddressForm({ ...addressForm, street: e.target.value })} />
              </div>
              <div className="profile-field-row">
                <div className="profile-field">
                  <label>Ciudad</label>
                  <input type="text" value={addressForm.city ?? ''} onChange={e => setAddressForm({ ...addressForm, city: e.target.value })} />
                </div>
                <div className="profile-field">
                  <label>Estado</label>
                  <input type="text" value={addressForm.state ?? ''} onChange={e => setAddressForm({ ...addressForm, state: e.target.value })} />
                </div>
              </div>
              <div className="profile-field-row">
                <div className="profile-field">
                  <label>Código Postal</label>
                  <input type="text" value={addressForm.zipCode ?? ''} onChange={e => setAddressForm({ ...addressForm, zipCode: e.target.value })} />
                </div>
                <div className="profile-field">
                  <label>País</label>
                  <input type="text" value={addressForm.country ?? ''} onChange={e => setAddressForm({ ...addressForm, country: e.target.value })} />
                </div>
              </div>
              <div className="address-form-actions">
                <button onClick={handleSaveAddress}>
                  {editingAddress ? 'Actualizar' : 'Agregar'}
                </button>
                <button className="btn-sm btn-secondary" onClick={resetAddressForm}>Cancelar</button>
              </div>
            </div>
          )}

          {addresses.length === 0 && !showAddressForm && (
            <p className="profile-empty">No tenés direcciones guardadas</p>
          )}

          {addresses.map(addr => (
            <div key={addr.id} className="address-card">
              <div className="address-card-content">
                <p>{addr.street}</p>
                <p>{addr.city}, {addr.state} - {addr.zipCode}</p>
                <p>{addr.country}</p>
              </div>
              <div className="address-card-actions">
                <button className="btn-sm" onClick={() => startEditAddress(addr)}>Editar</button>
                <button className="btn-sm btn-secondary" onClick={() => handleDeleteAddress(addr.id)}>Eliminar</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
