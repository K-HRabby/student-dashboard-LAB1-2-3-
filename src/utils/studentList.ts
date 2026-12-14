import type { SortOption, Student } from '../types'

// Keeps students whose name or major contains the search text (case-insensitive)
export function filterStudents(students: Student[], query: string): Student[] {
  const text = query.trim().toLowerCase()
  if (!text) return students
  return students.filter(
    (s) => s.name.toLowerCase().includes(text) || s.major.toLowerCase().includes(text),
  )
}

// Returns a sorted copy; never changes the original array
export function sortStudents(students: Student[], sortBy: SortOption): Student[] {
  const copy = [...students]
  if (sortBy === 'name') copy.sort((a, b) => a.name.localeCompare(b.name))
  if (sortBy === 'gpa') copy.sort((a, b) => b.gpa - a.gpa)
  return copy
}
