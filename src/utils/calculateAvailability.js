/**
 * Calculate available seats for a shuttle.
 * @param {number} totalSeats
 * @param {number} bookedSeats
 * @returns {number}
 */
export function calculateAvailability(totalSeats, bookedSeats) {
  return Math.max(0, totalSeats - bookedSeats)
}

/**
 * Returns true if a shuttle has available seats.
 * @param {number} totalSeats
 * @param {number} bookedSeats
 * @returns {boolean}
 */
export function hasAvailability(totalSeats, bookedSeats) {
  return calculateAvailability(totalSeats, bookedSeats) > 0
}
