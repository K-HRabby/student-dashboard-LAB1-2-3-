import { useEffect } from 'react'
import PropTypes from 'prop-types'

interface NotificationProps {
  message: string
  onClose: () => void
}

function Notification({ message, onClose }: NotificationProps) {
  // Auto-dismiss after 3 seconds; the cleanup cancels the timer if it closes early
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [message, onClose])

  return (
    <div className="notification" role="status">
      <span>✅ {message}</span>
      <button type="button" className="notification-close" onClick={onClose} aria-label="Close">
        ×
      </button>
    </div>
  )
}

Notification.propTypes = {
  message: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
}

export default Notification
