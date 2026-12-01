interface ClubBadgeProps {
  nome?: string
  classe?: string
}

export function ClubBadge({ nome, classe }: ClubBadgeProps) {
  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border ${classe || ''}`}>
      <span className="w-2 h-2 rounded-full bg-gold animate-pulse"></span>
      {nome || 'Sem clube'}
    </span>
  )
}