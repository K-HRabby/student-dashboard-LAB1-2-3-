import { useStudentContext } from '../context/StudentContext'

function SearchBar() {
  const { searchQuery, setSearchQuery } = useStudentContext()

  return (
    <input
      className="search-bar"
      type="search"
      placeholder="Search by name or major..."
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
    />
  )
}

export default SearchBar
