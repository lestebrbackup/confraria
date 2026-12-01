interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'
  showText?: boolean
}

const sizeMap: Record<string, string> = {
  sm: 'h-8 w-8',
  md: 'h-12 w-12',
  lg: 'h-16 w-16',
  xl: 'h-32 w-32',
  '2xl': 'h-48 w-48',
  '3xl': 'h-64 w-64',
}

export function Logo({ size = 'md', showText = true }: LogoProps) {
  const dim = size === 'sm' ? 32 : size === 'md' ? 48 : size === 'lg' ? 64 : size === 'xl' ? 128 : size === '2xl' ? 192 : 256
  return (
    <div className="flex flex-col items-center gap-4">
      <img
        src="/logo.png"
        alt="Confraria ACN"
        className={`object-cover ${sizeMap[size]}`}
        width={dim}
        height={dim}
        loading="eager"
        decoding="async"
      />
      {showText && (
        <span className="font-bold text-navy tracking-tight text-xl">
          <span className="italic">Confraria</span> ACN
        </span>
      )}
    </div>
  )
}