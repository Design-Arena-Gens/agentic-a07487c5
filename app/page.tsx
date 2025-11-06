'use client'

import { useState } from 'react'

export default function Home() {
  const [count, setCount] = useState(0)
  const [message, setMessage] = useState('')

  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '40px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        maxWidth: '500px',
        width: '100%'
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          marginBottom: '20px',
          color: '#333',
          textAlign: 'center'
        }}>
          Welcome! 🚀
        </h1>

        <p style={{
          fontSize: '1.1rem',
          color: '#666',
          textAlign: 'center',
          marginBottom: '30px'
        }}>
          A modern interactive web application
        </p>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '20px'
        }}>
          <div style={{
            background: '#f7f7f7',
            padding: '20px',
            borderRadius: '10px',
            textAlign: 'center'
          }}>
            <p style={{ fontSize: '1.2rem', marginBottom: '15px', color: '#333' }}>
              Counter: <strong style={{ fontSize: '2rem', color: '#667eea' }}>{count}</strong>
            </p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button
                onClick={() => setCount(count + 1)}
                style={{
                  padding: '12px 24px',
                  fontSize: '1rem',
                  border: 'none',
                  borderRadius: '8px',
                  background: '#667eea',
                  color: 'white',
                  cursor: 'pointer',
                  transition: 'transform 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                Increment
              </button>
              <button
                onClick={() => setCount(0)}
                style={{
                  padding: '12px 24px',
                  fontSize: '1rem',
                  border: '2px solid #667eea',
                  borderRadius: '8px',
                  background: 'white',
                  color: '#667eea',
                  cursor: 'pointer',
                  transition: 'transform 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                Reset
              </button>
            </div>
          </div>

          <div style={{
            background: '#f7f7f7',
            padding: '20px',
            borderRadius: '10px'
          }}>
            <input
              type="text"
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              style={{
                width: '100%',
                padding: '12px',
                fontSize: '1rem',
                border: '2px solid #ddd',
                borderRadius: '8px',
                marginBottom: '10px',
                boxSizing: 'border-box'
              }}
            />
            {message && (
              <p style={{
                padding: '15px',
                background: '#667eea',
                color: 'white',
                borderRadius: '8px',
                marginTop: '10px'
              }}>
                You typed: <strong>{message}</strong>
              </p>
            )}
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '20px',
            borderRadius: '10px',
            color: 'white',
            textAlign: 'center'
          }}>
            <p style={{ fontSize: '0.9rem', margin: 0 }}>
              🎉 Built with Next.js & React
            </p>
            <p style={{ fontSize: '0.9rem', margin: '5px 0 0 0' }}>
              ⚡ Deployed on Vercel
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
