import { useId, type ComponentProps } from "react"

type FormFieldProps = ComponentProps<"input"> & {
  label: string
  error?: string
  hint?: string
}

const FormField = ({
  label,
  error,
  hint,
  id,
  className = "",
  ...inputProps
}: FormFieldProps) => {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const hintId = `${inputId}-hint`
  const errorId = `${inputId}-error`

  const describedBy =
    [hint && hintId, error && errorId].filter(Boolean).join(" ") || undefined

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={inputId} className="text-sm font-medium text-text">
        {label}
        {inputProps.required && (
          <span aria-hidden="true" className="text-error-text">
            {" "}
            *
          </span>
        )}
      </label>

      {hint && (
        <p id={hintId} className="text-sm text-text-muted">
          {hint}
        </p>
      )}

      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`rounded-full border bg-input px-5 py-3 placeholder:text-text-placeholder focus:outline-none focus:ring-2 ${
          error
            ? "border-error-text focus:ring-error-text"
            : "border-input-border focus:ring-primary"
        }`}
        {...inputProps}
      />

      {error && (
        <p id={errorId} className="text-sm text-error-text">
          {error}
        </p>
      )}
    </div>
  )
}

export default FormField
