import { forwardRef, type TextareaHTMLAttributes, type InputHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

const fieldClass = (error?: string) =>
  cn(
    'w-full rounded-bepay-input border bg-bepay-panel px-3 py-2.5 text-sm text-bepay-text',
    'placeholder:text-bepay-text-muted focus:border-bepay-success focus:ring-2 focus:ring-bepay-success/20',
    error ? 'border-bepay-error' : 'border-bepay-border-input',
  )

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
  hint?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, hint, id, className, ...props },
  ref,
) {
  const inputId = id ?? props.name

  return (
    <div className="space-y-1.5">
      <label htmlFor={inputId} className="block text-sm font-medium text-bepay-text">
        {label}
        {props.required && <span className="text-bepay-error"> *</span>}
      </label>
      <input
        ref={ref}
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
        className={cn(fieldClass(error), className)}
        {...props}
      />
      {hint && !error && (
        <p id={`${inputId}-hint`} className="text-xs text-bepay-text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${inputId}-error`} className="text-xs text-[#c53030]" role="alert">
          {error}
        </p>
      )}
    </div>
  )
})

interface SelectProps extends InputHTMLAttributes<HTMLSelectElement> {
  label: string
  error?: string
  options: { value: string; label: string }[]
}

export function Select({ label, error, options, id, className, ...props }: SelectProps) {
  const selectId = id ?? props.name

  return (
    <div className="space-y-1.5">
      <label htmlFor={selectId} className="block text-sm font-medium text-bepay-text">
        {label}
        {props.required && <span className="text-bepay-error"> *</span>}
      </label>
      <select
        id={selectId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${selectId}-error` : undefined}
        className={cn(fieldClass(error), className)}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <p id={`${selectId}-error`} className="text-xs text-[#c53030]" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
  error?: string
}

export function Textarea({ label, error, id, className, ...props }: TextareaProps) {
  const textareaId = id ?? props.name

  return (
    <div className="space-y-1.5">
      <label htmlFor={textareaId} className="block text-sm font-medium text-bepay-text">
        {label}
      </label>
      <textarea
        id={textareaId}
        rows={3}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${textareaId}-error` : undefined}
        className={cn(fieldClass(error), className)}
        {...props}
      />
      {error && (
        <p id={`${textareaId}-error`} className="text-xs text-[#c53030]" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
