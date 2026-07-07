import { useState } from 'react'

/**
 * DataTable
 *
 * @param {Array}   columns        - [{ key, label, sortable, render }]
 * @param {Array}   data           - array of row objects
 * @param {string}  emptyMessage   - shown when data is empty
 * @param {boolean} loading        - shows skeleton rows when true
 */
function DataTable({ columns = [], data = [], emptyMessage = 'No data available.', loading = false }) {
  const [sortKey, setSortKey] = useState(null)
  const [sortDir, setSortDir] = useState('asc')

  function handleSort(key) {
    if (sortKey === key) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  const sortedData = [...data].sort((a, b) => {
    if (!sortKey) return 0
    const aVal = a[sortKey] ?? ''
    const bVal = b[sortKey] ?? ''
    const cmp = String(aVal).localeCompare(String(bVal), undefined, { numeric: true })
    return sortDir === 'asc' ? cmp : -cmp
  })

  return (
    <div className="sb-data-table">
      <div className="sb-data-table__scroll">
        <table className="sb-data-table__table" role="grid">
          <thead className="sb-data-table__head">
            <tr className="sb-data-table__row">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`sb-data-table__th${col.sortable ? ' sb-data-table__th--sortable' : ''}${sortKey === col.key ? ' sb-data-table__th--active' : ''}`}
                  scope="col"
                  aria-sort={sortKey === col.key ? (sortDir === 'asc' ? 'ascending' : 'descending') : undefined}
                  onClick={col.sortable ? () => handleSort(col.key) : undefined}
                >
                  <span className="sb-data-table__th-content">
                    {col.label}
                    {col.sortable && (
                      <span className="sb-data-table__sort-icon" aria-hidden="true">
                        {sortKey === col.key ? (sortDir === 'asc' ? '↑' : '↓') : '↕'}
                      </span>
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="sb-data-table__body">
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="sb-data-table__row sb-data-table__row--skeleton">
                  {columns.map((col) => (
                    <td key={col.key} className="sb-data-table__td">
                      <span className="sb-data-table__skeleton" />
                    </td>
                  ))}
                </tr>
              ))
            ) : sortedData.length === 0 ? (
              <tr className="sb-data-table__row">
                <td className="sb-data-table__empty" colSpan={columns.length}>
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              sortedData.map((row, rowIndex) => (
                <tr key={row.id ?? rowIndex} className="sb-data-table__row">
                  {columns.map((col) => (
                    <td key={col.key} className="sb-data-table__td">
                      {col.render ? col.render(row[col.key], row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default DataTable
