'use client'

import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const ref = useRef(null)

  useEffect(() => {
    const move = (e) => {
      if (!ref.current) return
      ref.current.style.transform = `translate(${e.clientX - 13}px, ${e.clientY - 2}px)`
    }
    window.addEventListener('mousemove', move, { passive: true })
    return () => window.removeEventListener('mousemove', move)
  }, [])

  return (
    <img
      ref={ref}
      src="/images/cursor.png"
      alt=""
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '24px',
        height: 'auto',
        pointerEvents: 'none',
        zIndex: 9999,
        willChange: 'transform',
      }}
    />
  )
}
