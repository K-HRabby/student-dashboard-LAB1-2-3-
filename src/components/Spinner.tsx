import PropTypes from 'prop-types'

interface SpinnerProps {
  message?: string
}

function Spinner({ message = 'Loading...' }: SpinnerProps) {
  return (
    <div className="spinner-wrapper" role="status">
      <div className="spinner" />
      <p>{message}</p>
    </div>
  )
}

Spinner.propTypes = {
  message: PropTypes.string,
}

export default Spinner
