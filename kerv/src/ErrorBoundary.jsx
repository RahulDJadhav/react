import React from 'react'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  render() {
    const { error } = this.state
    const { children } = this.props

    if (!error) return children

    return (
      <div style={{ textAlign: 'left', maxWidth: 960 }}>
        <h2 style={{ margin: '0 0 0.5rem' }}>UI crashed</h2>
        <pre
          style={{
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
            padding: 12,
            borderRadius: 12,
            background: 'rgba(0,0,0,0.35)',
            border: '1px solid rgba(255,255,255,0.12)',
          }}
        >
          {error?.stack || String(error)}
        </pre>
        <p style={{ opacity: 0.85 }}>
          Open DevTools Console for the full error.
        </p>
      </div>
    )
  }
}

export default ErrorBoundary

