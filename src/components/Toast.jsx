import { useEffect, useRef } from 'react'

export default function Toast({ message, show }) {
  return (
    <div className={`toast${show ? ' show' : ''}`}>
      <svg width="15" height="15" fill="none" stroke="#3D8B5F" strokeWidth="2.5" viewBox="0 0 24 24">
        <polyline points="20 6 9 17 4 12" />
      </svg>
      {message}
    </div>
  )
}
