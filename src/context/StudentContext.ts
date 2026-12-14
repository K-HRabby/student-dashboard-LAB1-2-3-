import { createContext, useContext } from 'react'
import type { SortOption, Student } from '../types'

export interface StudentContextValue {
  students: Student[]
  visibleStudents: Student[] // after search + sort
  loading: boolean
  searchQuery: string
  setSearchQuery: (query: string) => void
  sortBy: SortOption
  setSortBy: (sortBy: SortOption) => void
  favoriteIds: number[]
  toggleFavorite: (id: number) => void
  addStudent: (student: Student) => void
  removeStudent: (id: number) => void
}

export const StudentContext = createContext<StudentContextValue | null>(null)

// Small helper so components can write useStudentContext() instead of useContext(StudentContext)
export function useStudentContext(): StudentContextValue {
  const context = useContext(StudentContext)
  if (!context) {
    throw new Error('useStudentContext must be used inside StudentProvider')
  }
  return context
}
