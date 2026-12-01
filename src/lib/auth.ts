import { supabase } from './supabase'
import { registrarAuditoria } from './auditoria'

export async function obterPerfilAtual() {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  const { data, error } = await supabase
    .from('profiles')
    .select('*, clubes(*)')
    .eq('id', user.id)
    .single()

  if (error) return null
  return data
}

export async function atualizarPerfil(id: string, updates: Partial<{ nome: string; clube_id: string; avatar_url: string }>) {
  const { data, error } = await supabase
    .from('profiles')
    .update({ ...updates, atualizado_em: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function criarPerfilAdminGlobal(id: string, email: string, nome: string) {
  const { data, error } = await supabase
    .from('profiles')
    .insert({ id, email, nome, role: 'admin_global' })
    .select()
    .single()

  if (error) throw error
  await registrarAuditoria({
    entidade: 'profiles',
    entidade_id: id,
    acao: 'CREATE_ADMIN_GLOBAL',
    depois: { email, nome, role: 'admin_global' },
    usuario_id: id,
  })
  return data
}