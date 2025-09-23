import React from 'react'
import { useEffect } from 'react'

export default function Test() {
  useEffect(() => {
    alert('React component loaded! If you see this, React is working.')
    console.log('🎯 Test component rendered successfully!')
  }, [])

  return (
    <div style={{ 
      backgroundColor: 'red', 
      color: 'white', 
      padding: '50px', 
      fontSize: '24px',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 9999
    }}>
      <h1>TEST: Can you see this?</h1>
      <p>If you can see this text, React is working!</p>
    </div>
  )
}