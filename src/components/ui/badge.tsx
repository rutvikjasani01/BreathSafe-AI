import * as React from "react"
import { cn } from "../../lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'outline';
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  
  const variants = {
    default: "bg-[var(--color-primary-blue)]/20 text-[var(--color-secondary-blue)] border-[var(--color-primary-blue)]/30",
    success: "bg-[var(--color-primary-green)]/20 text-[var(--color-primary-green)] border-[var(--color-primary-green)]/30",
    warning: "bg-[var(--color-warning)]/20 text-[var(--color-warning)] border-[var(--color-warning)]/30",
    danger: "bg-[var(--color-danger)]/20 text-[var(--color-danger)] border-[var(--color-danger)]/30",
    outline: "border-[var(--color-border-color)] text-white",
  }

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 backdrop-blur-sm",
        variants[variant],
        className
      )}
      {...props}
    />
  )
}

export { Badge }
