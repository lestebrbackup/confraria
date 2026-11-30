import { Shield, Users } from 'lucide-react'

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
      <div className={`flex items-center justify-center rounded-xl bg-gradient-to-br from-navy to-navy/80 ${sizeMap[size]}`}>
        <Shield className="text-gold" />
      </div>
      {showText && (
        <span className="font-bold text-navy text-xl">Confraria ACN</span>
      )}
    </div>
  )
}