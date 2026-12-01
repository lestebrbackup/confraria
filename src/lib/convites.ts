import { supabase } from './supabase'
import { registrarAuditoria } from './auditoria'
import { criarNotificacao } from './notificacoes'

export interface Convite {
  id: string
  evento_id: string
  convidado_id: string
  token: string
  status: 'pendente' | 'confirmado' | 'recusado' | 'expirado'
  enviado_por: string
  enviado_em: string
  resposta_em?: string | null
  expira_em: string
}

/**
 * Gera um token seguro (hex de 32 bytes).
 */
export function gerarTokenConvite(): string {
  const array = new Uint8Array(32)
  crypto.getRandomValues(array)
  return Array.from(array, (b) => b.toString(16).padStart(2, '0')).join('')
}

/**
 * Cria um convite para um convidado em um evento.
 */
export async function criarConvite(evento_id: string, convidado_id: string, enviado_por: string) {
  const token = gerarTokenConvite()
  const expira_em = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() // 7 dias

  const { data, error } = await supabase
    .from('convites')
    .insert({
      evento_id,
      convidado_id,
      token,
      status: 'pendente',
      enviado_por,
      enviado_em: new Date().toISOString(),
      expira_em,
    })
    .select()
    .single()

  if (error) throw error

  await registrarAuditoria({
    entidade: 'convites',
    entidade_id: data.id,
    acao: 'CREATE',
    depois: { evento_id, convidado_id, token, status: 'pendente' },
    usuario_id: enviado_por,
  })

  return data
}

/**
 * Busca convite pelo token (para página pública de resposta).
 */
export async function buscarConvitePorToken(token: string) {
  const { data, error } = await supabase
    .from('convites')
    .select('*, eventos(*), convidados(*)')
    .eq('token', token)
    .single()

  if (error) return null
  return data
}

/**
 * Responde a um convite (confirmar ou recusar).
 */
export async function responderConvite(token: string, resposta: 'confirmado' | 'recusado') {
  const convite = await buscarConvitePorToken(token)
  if (!convite) throw new Error('Convite não encontrado')

  if (convite.status !== 'pendente') throw new Error('Convite já respondido')

  if (new Date() > new Date(convite.expira_em)) {
    await supabase.from('convites').update({ status: 'expirado' }).eq('token', token)
    throw new Error('Convite expirado')
  }

  const { error } = await supabase
    .from('convites')
    .update({ status: resposta, resposta_em: new Date().toISOString() })
    .eq('token', token)

  if (error) throw error

  await registrarAuditoria({
    entidade: 'convites',
    entidade_id: convite.id,
    acao: resposta === 'confirmado' ? 'CONFIRMADO' : 'RECUSADO',
    antes: { status: 'pendente' },
    depois: { status: resposta },
    usuario_id: convite.enviado_por,
  })

  return convite
}

/**
 * Lista convites de um evento.
 */
export async function listarConvitesPorEvento(evento_id: string) {
  const { data, error } = await supabase
    .from('convites')
    .select('*, convidados(*)')
    .eq('evento_id', evento_id)
    .order('enviado_em', { ascending: false })

  if (error) throw error
  return data ?? []
}

/**
 * Verifica vagas disponíveis e libera vaga para próximo da fila.
 */
export async function verificarVagas(evento_id: string) {
  const { data: evento } = await supabase
    .from('eventos')
    .select('capacidade_maxima')
    .eq('id', evento_id)
    .single()

  const { count } = await supabase
    .from('convites')
    .select('*', { head: true, count: 'exact' })
    .eq('evento_id', evento_id)
    .eq('status', 'confirmado')

  const capacidade = evento?.capacidade_maxima ?? 0
  const ocupadas = count ?? 0
  return { capacidade, ocupadas, disponiveis: Math.max(0, capacidade - ocupadas) }
}