interface EmptyStateProps {
  titulo: string
  descricao?: string
  actionLabel?: string
  onAction?: () => void
  icon?: React.ReactNode
}

export function EmptyState({
  titulo,
  descricao,
  actionLabel,
  onAction,
  icon,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      {icon && <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-6">{icon}</div>}
      <h3 className="text-xl font-semibold text-navy mb-2">{titulo}</h3>
      {descricao && <p className="text-gray-500 max-w-sm mb-6">{descricao}</p>}
      {actionLabel && onAction && (
        <button onClick={onAction} className="btn-primary px-8 py-3">
          {actionLabel}
        </button>
      )}
    </div>
  )
}