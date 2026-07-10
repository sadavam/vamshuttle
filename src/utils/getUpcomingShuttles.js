export function getUpcomingShuttles(shuttles, count = 3, branch = null) {
  const now = new Date()
  const currentMinutes = now.getHours() * 60 + now.getMinutes()

  return shuttles
    .filter((s) => s.type === 'morning' || s.branch === branch)
    .map((shuttle) => {
      const [hours, minutes] = shuttle.departureTime.split(':').map(Number)
      const shuttleMinutes = hours * 60 + minutes
      return { ...shuttle, _minutesFromNow: shuttleMinutes - currentMinutes }
    })
    .filter((s) => s._minutesFromNow > 0)
    .sort((a, b) => a._minutesFromNow - b._minutesFromNow)
    .slice(0, count)
}
