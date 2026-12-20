import { Component } from 'react'
import { reportError } from '../../observability/telemetry'

/** Contain render failures so one optional experience cannot blank the whole site. */
export default class ErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error, info) {
    reportError('react_render', error)
    if (import.meta.env.DEV) console.error('Portfolio section failed to render', error, info)
  }

  render() {
    if (this.state.failed) {
      return this.props.fallback ?? <div role="alert" className="p-6 text-center">This section could not be loaded. Please refresh the page to try again.</div>
    }
    return this.props.children
  }
}
