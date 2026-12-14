import { useEffect } from 'react'
import './App.css'
import AddStudentForm from './components/AddStudentForm'
import DashboardHeader from './components/DashboardHeader'
import SearchBar from './components/SearchBar'
import SortControls from './components/SortControls'
import Spinner from './components/Spinner'
import StatBadge from './components/StatBadge'
import StudentCard from './components/StudentCard'
import { useStudentContext } from './context/StudentContext'

function App() {
  // All student state now lives in StudentContext
  const { students, visibleStudents, loading, searchQuery } = useStudentContext()

  // Browser tab title follows the number of students shown
  useEffect(() => {
    document.title = `Dashboard — ${visibleStudents.length} Students`
  }, [visibleStudents.length])

  const averageGpa = students.length
    ? (students.reduce((sum, s) => sum + s.gpa, 0) / students.length).toFixed(2)
    : '0.00'

  return (
    <>
      <DashboardHeader title="Student Dashboard" tagline="Track students, courses and grades in one place" />

      <main className="app">
        {loading ? (
          <Spinner message="Loading students..." />
        ) : (
          <>
            <section id="overview" className="stats-bar">
              <StatBadge label="Total Students" value={students.length} />
              <StatBadge label="Average GPA" value={averageGpa} />
              <StatBadge label="Showing" value={visibleStudents.length} />
            </section>

            <section id="students">
              <h2 className="section-title">Students</h2>
              <div className="toolbar">
                <SearchBar />
                <SortControls />
              </div>

              {visibleStudents.length === 0 ? (
                <p className="empty-message">
                  {searchQuery ? `No students match "${searchQuery}".` : 'No students yet. Add one below.'}
                </p>
              ) : (
                <div className="student-grid">
                  {visibleStudents.map((student) => (
                    <StudentCard
                      key={student.id}
                      name={student.name}
                      id={student.id}
                      avatar={student.avatar}
                      gpa={student.gpa}
                      major={student.major}
                      courses={student.courses}
                    />
                  ))}
                </div>
              )}
            </section>

            <AddStudentForm />
          </>
        )}
      </main>
    </>
  )
}

export default App
