export function isBookingEnabled(departureTime) {
  const now = new Date()
  const [hours, minutes] = departureTime.split(':').map(Number)
  const departureMinutes = hours * 60 + minutes
  const currentMinutes = now.getHours() * 60 + now.getMinutes()
  const diff = departureMinutes - currentMinutes
  return diff > 0 && diff <= 120
}
