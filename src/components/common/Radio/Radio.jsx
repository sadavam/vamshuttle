function Radio({
  id,
  label,
  name,
  value,
  checked = false,
  disabled = false,
  onChange,
}) {
  return (
    <div className={`sb-radio${disabled ? ' sb-radio--disabled' : ''}`}>
      <label className="sb-radio__label" htmlFor={id}>
        <input
          id={id}
          className="sb-radio__input"
          type="radio"
          name={name}
          value={value}
          checked={checked}
          disabled={disabled}
          onChange={onChange}
        />
        <span className="sb-radio__circle" aria-hidden="true" />
        <span className="sb-radio__text">{label}</span>
      </label>
    </div>
  )
}

export default Radio
