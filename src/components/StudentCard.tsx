import PropTypes from 'prop-types'
import CourseTag from './CourseTag'
import StatBadge from './StatBadge'
import Avatar from './Avatar'
import { useStudentContext } from '../context/StudentContext'

const tagColors = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#0ea5e9']

interface StudentCardProps {
  name: string
  id: number
  avatar: string
  gpa: number
  major: string
  courses: string[]
}

function StudentCard({ name, id, avatar, gpa, major, courses }: StudentCardProps) {
  // Favorites and remove come from context instead of being passed down from App
  const { favoriteIds, toggleFavorite, removeStudent } = useStudentContext()
  const isFavorite = favoriteIds.includes(id)

  return (
    <div className="student-card">
      <button
        type="button"
        className={isFavorite ? 'favorite-button is-favorite' : 'favorite-button'}
        onClick={() => toggleFavorite(id)}
        aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      >
        {isFavorite ? '★' : '☆'}
      </button>

      <Avatar src={avatar} name={name} />
      <h3 className="student-name">{name}</h3>
      <p className="student-id">ID: {id}</p>
      <p className="student-major">{major}</p>

      <div className="card-stats">
        <StatBadge label="GPA" value={gpa.toFixed(2)} />
        <StatBadge label="Courses" value={courses.length} />
      </div>

      <div className="course-list">
        {courses.map((course, index) => (
          <CourseTag key={course} courseName={course} color={tagColors[index % tagColors.length]} />
        ))}
      </div>

      <button type="button" className="remove-button" onClick={() => removeStudent(id)}>
        Remove Student
      </button>
    </div>
  )
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.number.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  courses: PropTypes.arrayOf(PropTypes.string).isRequired,
}

export default StudentCard
