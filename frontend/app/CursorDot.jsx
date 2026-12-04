'use client'

import { useEffect, useRef } from 'react'

export default function CursorDot() {
  const dotRef = useRef(null)

  useEffect(() => {
    const dot = dotRef.current
    if (!dot) return

    let mouseX = -100, mouseY = -100
    let dotX = -100, dotY = -100
    let hovered = false
    let raf

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const onOver = (e) => {
      if (e.target.closest('a, button')) {
        hovered = true
        dot.style.width = '28px'
        dot.style.height = '28px'
        dot.style.backgroundColor = 'transparent'
        dot.style.border = '1.5px solid #111'
        dot.style.top = '-14px'
        dot.style.left = '-14px'
      }
    }

    const onOut = (e) => {
      if (e.target.closest('a, button')) {
        hovered = false
        dot.style.width = '6px'
        dot.style.height = '6px'
        dot.style.backgroundColor = '#111'
        dot.style.border = 'none'
        dot.style.top = '-3px'
        dot.style.left = '-3px'
      }
    }

    const animate = () => {
      dotX += (mouseX - dotX) * 0.12
      dotY += (mouseY - dotY) * 0.12
      dot.style.transform = `translate(${dotX}px, ${dotY}px)`
      raf = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    window.addEventListener('mouseout', onOut)
    raf = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      window.removeEventListener('mouseout', onOut)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={dotRef} style={{
      position: 'fixed',
      top: '-3px',
      left: '-3px',
      width: '6px',
      height: '6px',
      borderRadius: '50%',
      backgroundColor: '#111',
      pointerEvents: 'none',
      zIndex: 9999,
      transition: 'width 0.2s ease, height 0.2s ease, background-color 0.2s ease, border 0.2s ease, top 0.2s ease, left 0.2s ease',
    }} />
  )
}
