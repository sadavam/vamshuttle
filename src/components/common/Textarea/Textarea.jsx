function Textarea({
  id,
  label,
  placeholder,
  value,
  rows = 4,
  disabled = false,
  required = false,
  readOnly = false,
  error,
  helperText,
  onChange,
}) {
  return (
    <div className={`sb-textarea${error ? ' sb-textarea--error' : ''}${disabled ? ' sb-textarea--disabled' : ''}`}>
      {label && (
        <label className="sb-textarea__label" htmlFor={id}>
          {label}
          {required && <span className="sb-textarea__required" aria-hidden="true"> *</span>}
        </label>
      )}
      <textarea
        id={id}
        className="sb-textarea__field"
        placeholder={placeholder}
        value={value}
        rows={rows}
        disabled={disabled}
        required={required}
        readOnly={readOnly}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : helperText ? `${id}-helper` : undefined}
        onChange={onChange}
      />
      {error && (
        <span id={`${id}-error`} className="sb-textarea__error" role="alert">{error}</span>
      )}
      {!error && helperText && (
        <span id={`${id}-helper`} className="sb-textarea__helper">{helperText}</span>
      )}
    </div>
  )
}

export default Textarea
