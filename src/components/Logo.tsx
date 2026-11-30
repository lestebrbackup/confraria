interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  showText?: boolean
}

const sizeMap = {
  sm: 'h-8 w-8 text-base',
  md: 'h-12 w-12 text-2xl',
  lg: 'h-16 w-16 text-3xl',
}

export function Logo({ size = 'md', showText = true }: LogoProps) {
  return (
    <div className="flex items-center gap-3">
      <div className={`flex items-center justify-center rounded-2xl bg-gradient-to-br from-gold to-gold-light ${sizeMap[size]} shadow-lg shadow-gold/20 border border-gold/30`}>
        <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" strokeWidth="2.5" />
          <path d="M12 6v12M6 12h12" strokeWidth="1.5" opacity={0.3} />
          <circle cx="12" cy="12" r="2.5" fill="currentColor" />
        </svg>
      </div>
      {showText && (
        <span className="font-bold text-navy tracking-tight">
          <span className="italic">Confraria</span> ACN
        </span>
      )}
    </div>
  )
}