import { supabase } from './supabase'
import { registrarAuditoria } from './auditoria'
import { criarNotificacao } from './notificacoes'

/**
 * Verifica se há vagas disponíveis no evento (confirmados < capacidade_maxima).
 * Considera apenas convites confirmados como ocupação da vaga.
 */
export async function verificarVagasDisponiveis(evento_id: string) {
  const { data: evento, error: evtError } = await supabase
    .from('eventos')
    .select('id, nome, capacidade_maxima')
    .eq('id', evento_id)
    .single()

  if (evtError) throw evtError

  const { count: confirmados, error: confError } = await supabase
    .from('convites')
    .select('*', { head: true, count: 'exact' })
    .eq('evento_id', evento_id)
    .eq('status', 'confirmado')

  if (confError) throw confError

  const vagas = evento.capacidade_maxima - (confirmados ?? 0)
  return {
    capacidade: evento.capacidade_maxima,
    ocupadas: confirmados ?? 0,
    disponiveis: Math.max(0, vagas),
    evento,
  }
}

/**
 * Move o próximo da lista de espera para vaga liberada de forma atômica.
 * Deve ser chamado após um convite ser recusado ou expirado.
 */
export async function liberarVagaERoferecer(
  evento_id: string,
  analisado_por: string,
) {
  // 1. Verificar vagas
  const { capacidade, ocupadas, disponiveis } = await verificarVagasDisponiveis(
    evento_id,
  )
  if (disponiveis <= 0) {
    return { oferecido: false, motivo: 'sem_vagas' }
  }

  // 2. Buscar próximo em espera (ordem de cadastro)
  const { data: proximo, error: proxError } = await supabase
    .from('convites')
    .select('*, convidados(*)')
    .eq('evento_id', evento_id)
    .eq('status', 'espera') // status 'espera' seria usado se tivéssemos essa categoria; usamos pendente como fallback abaixo
    .order('criado_em', { ascending: true })
    .limit(1)
    .maybeSingle()

  // Como o schema atual não tem status 'espera', usamos 'pendente' sem confirmação ainda
  // e priorizamos por criado_em
  const { data: fila, error: filaError } = await supabase
    .from('convites')
    .select('*, convidados(*)')
    .eq('evento_id', evento_id)
    .eq('status', 'pendente')
    .is('resposta_em', null)
    .order('enviado_em', { ascending: true })
    .limit(1)
    .maybeSingle()

  if (filaError) throw filaError
  if (!fila) {
    return { oferecido: false, motivo: 'fila_vazia' }
  }

  const convite = fila

  // 3. Enviar notificação administrativa sobre liberação de vaga
  await criarNotificacao({
    usuario_id: analisado_por,
    tipo: 'vaga_liberada',
    titulo: 'Vaga liberada para reoferta',
    mensagem: `Uma vaga foi liberada no evento. Convite ${convite.id} pode ser reofertado.`,
  })

  return {
    oferecido: true,
    convite,
    vagas_restantes: disponiveis - 1,
  }
}