function Checkbox({
  id,
  label,
  checked = false,
  disabled = false,
  required = false,
  error,
  onChange,
}) {
  return (
    <div className={`sb-checkbox${disabled ? ' sb-checkbox--disabled' : ''}${error ? ' sb-checkbox--error' : ''}`}>
      <label className="sb-checkbox__label" htmlFor={id}>
        <input
          id={id}
          className="sb-checkbox__input"
          type="checkbox"
          checked={checked}
          disabled={disabled}
          required={required}
          aria-invalid={!!error}
          onChange={onChange}
        />
        <span className="sb-checkbox__box" aria-hidden="true" />
        <span className="sb-checkbox__text">{label}</span>
      </label>
      {error && (
        <span className="sb-checkbox__error" role="alert">{error}</span>
      )}
    </div>
  )
}

export default Checkbox
