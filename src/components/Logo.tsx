interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  showText?: boolean
}

const sizeMap = {
  sm: 'h-8 w-8',
  md: 'h-12 w-12',
  lg: 'h-16 w-16',
}

export function Logo({ size = 'md', showText = true }: LogoProps) {
  return (
    <div className="flex items-center gap-3">
      <img
        src="/logo.png"
        alt="Confraria ACN"
        className={`rounded-2xl shadow-lg shadow-gold/20 border border-gold/30 object-cover ${sizeMap[size]}`}
        width={size === 'sm' ? 32 : size === 'md' ? 48 : 64}
        height={size === 'sm' ? 32 : size === 'md' ? 48 : 64}
        loading="eager"
        decoding="async"
      />
      {showText && (
        <span className="font-bold text-navy tracking-tight">
          <span className="italic">Confraria</span> ACN
        </span>
      )}
    </div>
  )
}