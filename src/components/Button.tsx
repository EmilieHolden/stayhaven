import type { ComponentProps } from "react"
import { Link } from "react-router"
import { Loader2 } from "lucide-react"

type Variant = "primary" | "secondary" | "accent" | "danger" | "ghost"
type Size = "sm" | "md"

type StyleProps = {
  variant?: Variant
  size?: Size
  fullWidth?: boolean
}

const variants: Record<Variant, string> = {
  primary: "bg-primary text-on-primary hover:bg-primary-hover",
  secondary:
    "border border-primary text-primary hover:bg-primary hover:text-on-primary",
  accent: "bg-accent text-on-accent hover:bg-accent-hover",
  danger: "bg-error-text text-error-bg hover:opacity-90",
  ghost: "text-text-muted hover:text-text",
}

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3",
}

const getClasses = (
  { variant = "primary", size = "md", fullWidth = false }: StyleProps,
  className = ""
) => {
  return [
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    "disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    sizes[size],
    fullWidth ? "w-full" : "",
    className,
  ].join(" ")
}

type ButtonProps = ComponentProps<"button"> &
  StyleProps & { isLoading?: boolean }

const Button = ({
  variant,
  size,
  fullWidth,
  isLoading = false,
  disabled,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) => {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={getClasses({ variant, size, fullWidth }, className)}
      {...props}
    >
      {isLoading && (
        <Loader2 size={18} aria-hidden="true" className="animate-spin" />
      )}
      {children}
    </button>
  )
}

export default Button

type ButtonLinkProps = ComponentProps<typeof Link> & StyleProps

export const ButtonLink = ({
  variant,
  size,
  fullWidth,
  className,
  ...props
}: ButtonLinkProps) => {
  return (
    <Link
      className={getClasses({ variant, size, fullWidth }, className)}
      {...props}
    />
  )
}
