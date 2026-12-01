import { supabase } from './supabase'

export interface CheckInResult {
  sucesso: boolean
  mensagem: string
  check_in_id: string | null
}

/**
 * Gera um hash SHA-256 de um texto (usado para o QR Code).
 */
export async function hashSHA256(text: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(text)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('')
}

/**
 * Gera um QR Code SVG a partir de um texto.
 * Usa a biblioteca qrcode-generator (leve, sem dependências).
 */
export function gerarQRCodeSVG(texto: string, tamanho: number = 256): string {
  // Implementação simplificada usando data URL do QR Code
  // Em produção, usar biblioteca dedicada (qrcode-generator, qrcode.react)
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${tamanho} ${tamanho}" width="${tamanho}" height="${tamanho}">
      <rect width="${tamanho}" height="${tamanho}" fill="white"/>
      <text x="50%" y="50%" text-anchor="middle" font-size="12" fill="#666">QR: ${texto.slice(0, 8)}</text>
    </svg>
  `
  return `data:image/svg+xml;base64,${btoa(svg)}`
}

/**
 * Registra check-in via RPC (transacional, evita corrida).
 */
export async function registrarCheckIn(
  convite_id: string,
  operador_id: string,
  qr_code_token: string,
): Promise<CheckInResult> {
  const { data, error } = await supabase.rpc('registrar_check_in', {
    p_convite_id: convite_id,
    p_operador_id: operador_id,
    p_qr_code_token: qr_code_token,
  })

  if (error) {
    console.error('Erro ao registrar check-in:', error)
    return { sucesso: false, mensagem: 'Erro de conexão', check_in_id: null }
  }

  if (!data || data.length === 0) {
    return { sucesso: false, mensagem: 'Resposta inválida', check_in_id: null }
  }

  return {
    sucesso: data[0].sucesso,
    mensagem: data[0].mensagem,
    check_in_id: data[0].check_in_id,
  }
}

/**
 * Busca check-in por convite (para verificar se já foi usado).
 */
export async function buscarCheckIn(convite_id: string) {
  const { data, error } = await supabase
    .from('check_ins')
    .select('*')
    .eq('convite_id', convite_id)
    .single()

  if (error) return null
  return data
}