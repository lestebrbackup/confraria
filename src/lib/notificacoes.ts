import { supabase } from './supabase'
import type { NotificacaoCreate } from '../types/database'

export async function criarNotificacao({
  usuario_id,
  tipo,
  titulo,
  mensagem,
}: NotificacaoCreate) {
  const { error } = await supabase.from('notificacoes').insert({
    usuario_id,
    tipo,
    titulo,
    mensagem,
  })

  if (error) {
    console.error('Erro ao criar notificação:', error)
  }
}

export async function listarNotificacoes(usuario_id: string) {
  const { data, error } = await supabase
    .from('notificacoes')
    .select('*')
    .eq('usuario_id', usuario_id)
    .order('criado_em', { ascending: false })
    .limit(50)

  if (error) throw error
  return data
}

export async function marcarNotificacaoLida(id: string, usuario_id: string) {
  const { error } = await supabase
    .from('notificacoes')
    .update({ lida: true })
    .eq('id', id)
    .eq('usuario_id', usuario_id)

  if (error) throw error
}

export async function contarNaoLidas(usuario_id: string) {
  const { count, error } = await supabase
    .from('notificacoes')
    .select('*', { head: true, count: 'exact' })
    .eq('usuario_id', usuario_id)
    .eq('lida', false)

  if (error) throw error
  return count ?? 0
}
import { supabase } from './supabase'
import type { NotificacaoCreate } from '../types/database'

export async function criarNotificacao({
  usuario_id,
  tipo,
  titulo,
  mensagem,
}: NotificacaoCreate) {
  const { error } = await supabase.from('notificacoes').insert({
    usuario_id,
    tipo,
    titulo,
    mensagem,
  })

  if (error) {
    console.error('Erro ao criar notificação:', error)
  }
}

export async function listarNotificacoes(usuario_id: string) {
  const { data, error } = await supabase
    .from('notificacoes')
    .select('*')
    .eq('usuario_id', usuario_id)
    .order('criado_em', { ascending: false })
    .limit(50)

  if (error) throw error
  return data
}

export async function marcarNotificacaoLida(id: string, usuario_id: string) {
  const { error } = await supabase
    .from('notificacoes')
    .update({ lida: true })
    .eq('id', id)
    .eq('usuario_id', usuario_id)

  if (error) throw error
}

export async function contarNaoLidas(usuario_id: string) {
  const { count, error } = await supabase
    .from('notificacoes')
    .select('*', { head: true, count: 'exact' })
    .eq('usuario_id', usuario_id)
    .eq('lida', false)

  if (error) throw error
  return count ?? 0
}