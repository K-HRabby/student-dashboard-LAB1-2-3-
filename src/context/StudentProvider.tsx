import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import PropTypes from 'prop-types'
import { StudentContext } from './StudentContext'
import { initialStudents } from '../data/students'
import { DEFAULT_AVATAR } from '../data/avatars'
import type { SortOption, Student } from '../types'
import { filterStudents, sortStudents } from '../utils/studentList'

const STORAGE_KEY = 'students'

// Reads the saved list from localStorage; falls back to the sample data
function loadSavedStudents(): Student[] {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (!saved) return initialStudents
  try {
    const parsed = JSON.parse(saved) as Student[]
    // Students saved without a picture get the default one
    return parsed.map((s) => ({ ...s, avatar: s.avatar || DEFAULT_AVATAR }))
  } catch {
    return initialStudents
  }
}

interface StudentProviderProps {
  children: ReactNode
}

function StudentProvider({ children }: StudentProviderProps) {
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('default')
  const [favoriteIds, setFavoriteIds] = useState<number[]>([])

  // Simulated API fetch (1.5 s) that rehydrates the list from localStorage on app load
  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(loadSavedStudents())
      setLoading(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  // Persist the list every time it changes (but not before it has loaded)
  useEffect(() => {
    if (!loading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students))
    }
  }, [students, loading])

  function toggleFavorite(id: number) {
    setFavoriteIds((prev) => (prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]))
  }

  function addStudent(student: Student) {
    setStudents((prev) => [...prev, student])
  }

  function removeStudent(id: number) {
    setStudents((prev) => prev.filter((s) => s.id !== id))
    setFavoriteIds((prev) => prev.filter((favId) => favId !== id))
  }

  const visibleStudents = sortStudents(filterStudents(students, searchQuery), sortBy)

  const value = {
    students,
    visibleStudents,
    loading,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    favoriteIds,
    toggleFavorite,
    addStudent,
    removeStudent,
  }

  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>
}

StudentProvider.propTypes = {
  children: PropTypes.node.isRequired,
}

export default StudentProvider
