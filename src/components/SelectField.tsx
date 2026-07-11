import clsx from "clsx";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectFieldProps {
  label: string;
  name: string;
  options: SelectOption[];
  /** Disabled, pre-selected prompt (e.g. "Оберіть послугу з списку"). */
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  required?: boolean;
  error?: string;
  onChange?: (value: string) => void;
  className?: string;
  fullWidth?: boolean;
}

/**
 * Labeled `<select>` styled with the `.field` component class.
 */
export function SelectField({
  label,
  name,
  options,
  placeholder,
  value,
  defaultValue,
  required,
  error,
  onChange,
  className,
  fullWidth,
}: SelectFieldProps) {
  const invalid = Boolean(error);
  return (
    <div className={clsx(fullWidth && "sm:col-span-2", className)}>
      <label htmlFor={name} className="field-label">
        {label}
      </label>
      <select
        id={name}
        name={name}
        required={required}
        value={value}
        defaultValue={defaultValue ?? (placeholder ? "" : undefined)}
        aria-invalid={invalid || undefined}
        onChange={(e) => onChange?.(e.target.value)}
        className="field"
      >
        {placeholder ? (
          <option value="" disabled>
            {placeholder}
          </option>
        ) : null}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error ? <p className="field-error">{error}</p> : null}
    </div>
  );
}
