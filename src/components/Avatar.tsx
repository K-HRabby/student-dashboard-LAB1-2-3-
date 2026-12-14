import { useState } from 'react'
import PropTypes from 'prop-types'
import { DEFAULT_AVATAR } from '../data/avatars'

interface AvatarProps {
  src: string
  name: string
}

// Shows the student's picture; if it is missing or broken, shows the default picture instead
function Avatar({ src, name }: AvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const imageSrc = !src || failedSrc === src ? DEFAULT_AVATAR : src

  return <img className="avatar" src={imageSrc} alt={name} onError={() => setFailedSrc(src)} />
}

Avatar.propTypes = {
  src: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
}

export default Avatar
