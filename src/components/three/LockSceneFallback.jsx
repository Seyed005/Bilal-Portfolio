export default function LockSceneFallback() {
  return (
    <div className="lock-fallback-art" aria-hidden="true">
      <div className="lock-fallback-shackle" />
      <div className="lock-fallback-housing">
        <div className="lock-fallback-glass" />
        <div className="lock-fallback-gear lock-fallback-gear-main" />
        <div className="lock-fallback-gear lock-fallback-gear-small" />
        <div className="lock-fallback-keyway" />
      </div>
      <i className="lock-fallback-fastener lock-fallback-fastener-a" />
      <i className="lock-fallback-fastener lock-fallback-fastener-b" />
    </div>
  )
}
