import { useStudentContext } from '../context/StudentContext'
import type { SortOption } from '../types'

const options: { value: SortOption; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'name', label: 'Name (A–Z)' },
  { value: 'gpa', label: 'GPA (High–Low)' },
]

function SortControls() {
  const { sortBy, setSortBy } = useStudentContext()

  return (
    <div className="sort-controls">
      <span>Sort by:</span>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className={sortBy === option.value ? 'sort-button active' : 'sort-button'}
          onClick={() => setSortBy(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

export default SortControls
