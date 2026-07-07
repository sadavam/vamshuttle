function Select({
  id,
  label,
  options = [],
  value,
  placeholder = 'Select an option',
  disabled = false,
  required = false,
  error,
  helperText,
  onChange,
}) {
  return (
    <div className={`sb-select${error ? ' sb-select--error' : ''}${disabled ? ' sb-select--disabled' : ''}`}>
      {label && (
        <label className="sb-select__label" htmlFor={id}>
          {label}
          {required && <span className="sb-select__required" aria-hidden="true"> *</span>}
        </label>
      )}
      <div className="sb-select__wrapper">
        <select
          id={id}
          className="sb-select__field"
          value={value}
          disabled={disabled}
          required={required}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : helperText ? `${id}-helper` : undefined}
          onChange={onChange}
        >
          <option value="" disabled>{placeholder}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <span className="sb-select__arrow" aria-hidden="true" />
      </div>
      {error && (
        <span id={`${id}-error`} className="sb-select__error" role="alert">{error}</span>
      )}
      {!error && helperText && (
        <span id={`${id}-helper`} className="sb-select__helper">{helperText}</span>
      )}
    </div>
  )
}

export default Select
