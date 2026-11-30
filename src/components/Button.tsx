import { cn } from '../lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'gold' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}: ButtonProps) {
  const variants = {
    primary: 'bg-navy text-white hover:bg-navy/90 hover:-translate-y-1 hover:shadow-lg hover:shadow-navy/25 active:translate-y-0',
    gold: 'bg-gold text-white hover:bg-gold/90 hover:-translate-y-1 hover:shadow-lg hover:shadow-gold/20 active:translate-y-0',
    outline: 'border border-gray-300 text-navy hover:bg-gray-50 hover:-translate-y-1 hover:shadow-md active:translate-y-0',
    ghost: 'text-navy hover:bg-gray-100 hover:-translate-y-1 active:translate-y-0',
  }

  const sizes = {
    sm: 'px-3 py-2 text-sm rounded-lg',
    md: 'px-6 py-3 text-base rounded-xl',
    lg: 'px-8 py-4 text-lg rounded-xl',
  }

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center font-semibold transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}