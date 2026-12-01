type ConviteStatus = 'pendente' | 'confirmado' | 'recusado' | 'expirado'

interface StatusBadgeProps {
  status: ConviteStatus
  classe?: string
}

export function StatusBadge({ status, classe }: StatusBadgeProps) {
  const variants: Record<ConviteStatus, string> = {
    pendente: 'bg-gray-100 text-gray-700 border border-gray-200',
    confirmado: 'bg-green-100 text-green-700 border border-green-200',
    recusado: 'bg-red-100 text-red-700 border border-red-200',
    expirado: 'bg-gray-100 text-gray-500 border border-gray-200',
  }

  const labels: Record<ConviteStatus, string> = {
    pendente: 'Pendente',
    confirmado: 'Confirmado',
    recusado: 'Recusado',
    expirado: 'Expirado',
  }

  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-medium border ${variants[status]} ${classe || ''}`}>
      {labels[status]}
    </span>
  )
}