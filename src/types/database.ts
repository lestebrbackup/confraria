export interface AuditoriaCreate {
  entidade: string
  entidade_id: string
  acao: string
  antes?: any
  depois?: any
  usuario_id: string
}

export interface NotificacaoCreate {
  usuario_id: string
  tipo: string
  titulo: string
  mensagem: string
}
export type Role = 'admin_global' | 'admin' | 'colaborador'

export interface Profile {
  id: string
  email: string
  nome: string
  role: Role
  clube_id?: string
  avatar_url?: string
  created_at: string
}

export interface Clube {
  id: string
  nome: string
  logo_url?: string
  endereco?: string
  contato?: string
  criado_por: string
  criado_em: string
  atualizado_em: string
}

export interface Evento {
  id: string
  nome: string
  descricao?: string
  data: string
  horario: string
  fuso_horario: string
  endereco?: string
  capacidade_maxima: number
  banner_url?: string
  clube_id?: string
  tipo: 'geral' | 'privado'
  status: 'ativo' | 'encerrado' | 'cancelado'
  criado_por: string
  criado_em: string
  atualizado_em: string
}

export interface Convidado {
  id: string
  nome: string
  telefone?: string
  email?: string
  clube_id?: string
  criado_por: string
  criado_em: string
  atualizado_em: string
}

export interface Convite {
  id: string
  evento_id: string
  convidado_id: string
  token: string
  status: 'pendente' | 'confirmado' | 'recusado' | 'expirado'
  resposta_em?: string
  enviado_por: string
  enviado_em: string
  expira_em: string
}

export interface CheckIn {
  id: string
  convite_id: string
  qr_code_token: string
  usado_em?: string
  operador_id?: string
  criado_em: string
}

export interface SugestaoConvidado {
  id: string
  evento_id: string
  nome_sugerido: string
  celular?: string
  email?: string
  grau_relacionamento?: string
  status: 'pendente' | 'aprovada' | 'rejeitada'
  sugerido_por: string
  analisado_por?: string
  analisado_em?: string
  criado_em: string
}

export interface Notificacao {
  id: string
  usuario_id: string
  tipo: string
  titulo: string
  mensagem: string
  lida: boolean
  criado_em: string
}

export interface Auditoria {
  id: string
  entidade: string
  entidade_id: string
  acao: string
  antes?: any
  depois?: any
  usuario_id: string
  criado_em: string
}