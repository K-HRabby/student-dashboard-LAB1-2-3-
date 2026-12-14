import { useContext } from 'react'
import PropTypes from 'prop-types'
import { ThemeContext } from '../context/ThemeContext'
import { useStudentContext } from '../context/StudentContext'

interface DashboardHeaderProps {
  title: string
  tagline: string
}

function DashboardHeader({ title, tagline }: DashboardHeaderProps) {
  const { theme, toggleTheme } = useContext(ThemeContext)
  const { favoriteIds } = useStudentContext()

  return (
    <header className="dashboard-header">
      <div className="header-top">
        <div>
          <h1 className="header-title">{title}</h1>
          <p className="header-tagline">{tagline}</p>
        </div>
        <div className="header-actions">
          <span className="favorite-count">★ Favorites: {favoriteIds.length}</span>
          <button type="button" className="theme-toggle" onClick={toggleTheme}>
            {theme === 'light' ? '🌙 Dark mode' : '☀️ Light mode'}
          </button>
        </div>
      </div>

      <nav className="header-nav">
        <a href="#overview">Overview</a>
        <a href="#students">Students</a>
        <a href="#add-student">Add Student</a>
      </nav>
    </header>
  )
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
}

export default DashboardHeader
