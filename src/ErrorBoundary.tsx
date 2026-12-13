import { Component, type ReactNode } from 'react'

export class ErrorBoundary extends Component<
  { children: ReactNode },
  { error: Error | null }
> {
  state = { error: null as Error | null }

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            padding: 24,
            fontFamily: 'monospace',
            color: '#b00020',
            whiteSpace: 'pre-wrap',
            background: '#fff',
          }}
        >
          <h2>运行时错误</h2>
          {String(this.state.error?.stack || this.state.error)}
        </div>
      )
    }
    return this.props.children
  }
}
