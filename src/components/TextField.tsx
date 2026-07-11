import clsx from "clsx";

export interface TextFieldProps {
  label: string;
  name: string;
  /** Render a multi-line `<textarea>` instead of an `<input>`. */
  multiline?: boolean;
  type?: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  required?: boolean;
  rows?: number;
  /** Error message shown below the field; also marks the control invalid. */
  error?: string;
  onChange?: (value: string) => void;
  className?: string;
  /** Span both columns inside a two-column grid. */
  fullWidth?: boolean;
}

/**
 * Labeled text input (or textarea). Uses the `.field`, `.field-label` and
 * `.field-error` component classes so it matches the contact form styling.
 */
export function TextField({
  label,
  name,
  multiline = false,
  type = "text",
  placeholder,
  value,
  defaultValue,
  required,
  rows = 2,
  error,
  onChange,
  className,
  fullWidth,
}: TextFieldProps) {
  const invalid = Boolean(error);
  const control = multiline ? (
    <textarea
      id={name}
      name={name}
      rows={rows}
      required={required}
      placeholder={placeholder}
      value={value}
      defaultValue={defaultValue}
      aria-invalid={invalid || undefined}
      onChange={(e) => onChange?.(e.target.value)}
      className="field resize-y"
    />
  ) : (
    <input
      id={name}
      name={name}
      type={type}
      required={required}
      placeholder={placeholder}
      value={value}
      defaultValue={defaultValue}
      aria-invalid={invalid || undefined}
      onChange={(e) => onChange?.(e.target.value)}
      className="field"
    />
  );

  return (
    <div className={clsx(fullWidth && "sm:col-span-2", className)}>
      <label htmlFor={name} className="field-label">
        {label}
      </label>
      {control}
      {error ? <p className="field-error">{error}</p> : null}
    </div>
  );
}
