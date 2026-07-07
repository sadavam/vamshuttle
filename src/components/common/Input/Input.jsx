function Input({
  id,
  label,
  type = 'text',
  placeholder,
  value,
  disabled = false,
  required = false,
  readOnly = false,
  error,
  helperText,
  onChange,
}) {
  return (
    <div className={`sb-input${error ? ' sb-input--error' : ''}${disabled ? ' sb-input--disabled' : ''}`}>
      {label && (
        <label className="sb-input__label" htmlFor={id}>
          {label}
          {required && <span className="sb-input__required" aria-hidden="true"> *</span>}
        </label>
      )}
      <input
        id={id}
        className="sb-input__field"
        type={type}
        placeholder={placeholder}
        value={value}
        disabled={disabled}
        required={required}
        readOnly={readOnly}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : helperText ? `${id}-helper` : undefined}
        onChange={onChange}
      />
      {error && (
        <span id={`${id}-error`} className="sb-input__error" role="alert">{error}</span>
      )}
      {!error && helperText && (
        <span id={`${id}-helper`} className="sb-input__helper">{helperText}</span>
      )}
    </div>
  )
}

export default Input
