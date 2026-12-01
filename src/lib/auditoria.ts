import { supabase } from './supabase'
import type { AuditoriaCreate } from '../types/database'

export async function registrarAuditoria({
  entidade,
  entidade_id,
  acao,
  antes,
  depois,
  usuario_id,
}: AuditoriaCreate) {
  const { error } = await supabase.from('auditoria').insert({
    entidade,
    entidade_id,
    acao,
    antes: antes ? JSON.parse(JSON.stringify(antes)) : null,
    depois: depois ? JSON.parse(JSON.stringify(depois)) : null,
    usuario_id,
  })

  if (error) {
    console.error('Erro ao registrar auditoria:', error)
  }
}
import { supabase } from './supabase'
import type { AuditoriaCreate } from '../types/database'

export async function registrarAuditoria({
  entidade,
  entidade_id,
  acao,
  antes,
  depois,
  usuario_id,
}: AuditoriaCreate) {
  const { error } = await supabase.from('auditoria').insert({
    entidade,
    entidade_id,
    acao,
    antes: antes ? JSON.parse(JSON.stringify(antes)) : null,
    depois: depois ? JSON.parse(JSON.stringify(depois)) : null,
    usuario_id,
  })

  if (error) {
    // Não quebrar o fluxo principal por falha de auditoria, mas logar para rastreamento
    console.error('Erro ao registrar auditoria:', error)
  }
}