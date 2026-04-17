import { useEffect, useState } from 'react'
import { usersApi } from '@/api/index'
import { Header } from '@/components/layout/Header'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Modal } from '@/components/ui/Modal'
import { Table, Thead, Th, Tbody, Tr, Td } from '@/components/ui/Table'
import { fmtDateTime, ROLE_LABELS } from '@/utils/format'
import type { User } from '@/types'
import toast from 'react-hot-toast'

const ROLES = Object.entries(ROLE_LABELS)
const roleColor: Record<string, any> = { admin:'red', project_manager:'blue', financial_analyst:'green', consultant:'amber', observer:'teal' }

export function UsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [logs, setLogs] = useState<any[]>([])
  const [showAdd, setShowAdd] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', role: 'observer', password: '', password_confirm: '' })
  const [saving, setSaving] = useState(false)
  const [tab, setTab] = useState<'users' | 'logs'>('users')

  const load = () => {
    usersApi.list().then(r => setUsers(r.data.users ?? []))
    usersApi.activityLog({ per_page: 30 }).then(r => setLogs(r.data.data ?? []))
  }
  useEffect(() => { load() }, [])

  const saveUser = async () => {
    if (form.password !== form.password_confirm) { toast.error('Les mots de passe ne correspondent pas.'); return }
    setSaving(true)
    try {
      await usersApi.create({ name: form.name, email: form.email, role: form.role, password: form.password })
      toast.success('Utilisateur créé.')
      setShowAdd(false)
      setForm({ name: '', email: '', role: 'observer', password: '', password_confirm: '' })
      load()
    } catch (e: any) {
      const errs = e.response?.data?.errors
      if (errs) Object.values(errs).flat().forEach((m: any) => toast.error(m))
      else toast.error(e.response?.data?.message ?? 'Erreur')
    } finally { setSaving(false) }
  }

  const toggleActive = async (u: User) => {
    await usersApi.update(u.id, { is_active: !u.is_active })
    toast.success(u.is_active ? 'Compte désactivé.' : 'Compte activé.')
    load()
  }

  const initials = (name: string) => name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()

  return (
    <div className="flex flex-col flex-1">
      <Header title="Gestion des Utilisateurs" subtitle="RBAC · Contrôle d'accès · Journal d'activité"
        actions={<Button size="sm" onClick={() => setShowAdd(true)}>+ Nouvel Utilisateur</Button>}
      />
      <div className="p-6 space-y-4">
        {/* Tabs */}
        <div className="flex gap-1 border-b border-white/[0.06]">
          {(['users','logs'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-2 text-xs font-semibold border-b-2 -mb-px transition-colors ${tab === t ? 'text-blue-400 border-blue-500' : 'text-slate-500 border-transparent hover:text-slate-300'}`}>
              {t === 'users' ? `👥 Utilisateurs (${users.length})` : '📋 Journal d\'Activité'}
            </button>
          ))}
        </div>

        {tab === 'users' ? (
          <Card className="!p-0">
            <Table>
              <Thead>
                <Th>Utilisateur</Th><Th>Email</Th><Th>Rôle</Th>
                <Th>Statut</Th><Th>2FA</Th><Th>Dernière connexion</Th><Th>Actions</Th>
              </Thead>
              <Tbody>
                {users.map(u => (
                  <Tr key={u.id}>
                    <Td>
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-violet-500 flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0">{initials(u.name)}</div>
                        <span className="text-slate-200 font-medium">{u.name}</span>
                      </div>
                    </Td>
                    <Td>{u.email}</Td>
                    <Td><Badge variant={roleColor[u.role] ?? 'gray'}>{ROLE_LABELS[u.role] ?? u.role}</Badge></Td>
                    <Td><Badge variant={u.is_active ? 'green' : 'red'}>{u.is_active ? 'Actif' : 'Inactif'}</Badge></Td>
                    <Td><Badge variant={u.two_factor_enabled ? 'green' : 'gray'}>{u.two_factor_enabled ? '✓ ON' : 'OFF'}</Badge></Td>
                    <Td>{u.last_login_at ? fmtDateTime(u.last_login_at) : '—'}</Td>
                    <Td>
                      <div className="flex gap-1">
                        <Button size="sm" variant="outline" className="!px-2 !py-1" onClick={() => toggleActive(u)}>
                          {u.is_active ? '🔒' : '🔓'}
                        </Button>
                        <Button size="sm" variant="ghost" className="!px-2 !py-1">✏</Button>
                      </div>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </Card>
        ) : (
          <Card className="!p-0">
            <Table>
              <Thead><Th>Horodatage</Th><Th>Utilisateur</Th><Th>Action</Th><Th>Adresse IP</Th></Thead>
              <Tbody>
                {logs.map(log => (
                  <Tr key={log.id}>
                    <Td>{fmtDateTime(log.created_at)}</Td>
                    <Td><span className="text-slate-200">{log.user?.name ?? 'Système'}</span></Td>
                    <Td>
                      <span className={`text-xs font-mono px-1.5 py-0.5 rounded ${
                        log.action.includes('delete') ? 'bg-red-500/15 text-red-400' :
                        log.action.includes('create') ? 'bg-emerald-500/15 text-emerald-400' :
                        log.action.includes('update') || log.action.includes('change') ? 'bg-blue-500/15 text-blue-400' :
                        'bg-slate-500/15 text-slate-400'
                      }`}>{log.action}</span>
                    </Td>
                    <Td><span className="font-mono text-xs text-slate-600">{log.ip_address ?? '—'}</span></Td>
                  </Tr>
                ))}
                {!logs.length && <Tr><Td className="text-center py-6 text-slate-600" colSpan={4}>Aucune activité.</Td></Tr>}
              </Tbody>
            </Table>
          </Card>
        )}
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="+ Nouvel Utilisateur"
        footer={<><Button variant="outline" onClick={() => setShowAdd(false)}>Annuler</Button><Button loading={saving} onClick={saveUser}>Créer</Button></>}>
        <div className="space-y-3">
          <Input label="Nom complet *" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
          <Input label="Email *" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
          <Select label="Rôle *" value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))}>
            {ROLES.map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </Select>
          <Input label="Mot de passe * (min 12 car., maj., chiffre, spécial)" type="password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} />
          <Input label="Confirmer le mot de passe *" type="password" value={form.password_confirm} onChange={e => setForm(f => ({ ...f, password_confirm: e.target.value }))} />
          {form.role === 'admin' && (
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-3 text-xs text-amber-400">
              🔒 Le rôle Administrateur requiert une authentification 2FA. L'utilisateur devra la configurer lors de sa première connexion.
            </div>
          )}
        </div>
      </Modal>
    </div>
  )
}
