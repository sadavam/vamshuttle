/**
 * Format a date string or Date object to a readable format.
 * @param {string|Date} date
 * @param {Intl.DateTimeFormatOptions} options
 * @returns {string}
 */
export function formatDate(date, options = { day: '2-digit', month: 'short', year: 'numeric' }) {
  return new Intl.DateTimeFormat('en-IN', options).format(new Date(date))
}

/**
 * Format a time string (HH:mm) to 12-hour format.
 * @param {string} time - e.g. "09:00"
 * @returns {string} - e.g. "9:00 AM"
 */
export function formatTime(time) {
  const [hours, minutes] = time.split(':').map(Number)
  const period = hours >= 12 ? 'PM' : 'AM'
  const h = hours % 12 || 12
  return `${h}:${String(minutes).padStart(2, '0')} ${period}`
}
