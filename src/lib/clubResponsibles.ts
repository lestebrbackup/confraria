import { supabase } from './supabase'

export interface ClubResponsible {
  id: string
  clube_id: string
  profile_id: string
  created_at: string
  profile?: {
    id: string
    nome: string
    email: string
    role: string
  }
}

export async function listarResponsaveis(clube_id: string) {
  const { data, error } = await supabase
    .from('club_responsibles')
    .select('*, profiles(id, nome, email, role)')
    .eq('clube_id', clube_id)
    .order('created_at')

  if (error) throw error
  return data ?? []
}

export async function adicionarResponsavel(clube_id: string, profile_id: string) {
  const { data, error } = await supabase
    .from('club_responsibles')
    .insert({ clube_id, profile_id })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function removerResponsavel(id: string) {
  const { error } = await supabase
    .from('club_responsibles')
    .delete()
    .eq('id', id)

  if (error) throw error
}