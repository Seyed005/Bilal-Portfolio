import useGitHubData from '../../../hooks/useGitHubData'
import { githubUsername as USER } from '../../../services/github'

export default function GitHubDashboard() {
  const { repos, events, savedAt: updatedAt, loading, error, remaining, reload } = useGitHubData()
  const retry = () => reload()
  const stars = repos.reduce((sum, repo) => sum + (Number.isFinite(repo.stargazers_count) ? repo.stargazers_count : 0), 0)
  const forks = repos.reduce((sum, repo) => sum + (Number.isFinite(repo.forks_count) ? repo.forks_count : 0), 0)

  return (
    <div className="os-github">
      <header className="os-github-header"><div><p className="os-eyebrow">PUBLIC REST API · READ ONLY</p><h3>@{USER}</h3><p>Public repositories and recent public events only. No token is used.</p></div><a href={`https://github.com/${USER}`} target="_blank" rel="noreferrer">Open GitHub ↗</a></header>
      <div className="os-github-stats"><div><strong>{loading && !repos.length ? '…' : repos.length}</strong><span>Repositories loaded</span></div><div><strong>{stars}</strong><span>Stars in returned set</span></div><div><strong>{forks}</strong><span>Forks in returned set</span></div><div><strong>{events.length}</strong><span>Recent public events</span></div></div>
      {error && <div className="os-github-error" role="alert"><p>{error}</p><button type="button" onClick={retry}>Retry</button></div>}
      {loading && !repos.length && <p className="os-loading-state" role="status">Loading public repository data…</p>}
      {!loading && !error && repos.length === 0 && <p className="os-empty-state">No public repositories were returned by the API.</p>}
      <div className="os-repository-grid">
        {repos.slice(0, 12).map((repo) => {
          const url = `https://github.com/${USER}/${encodeURIComponent(repo.name)}`
          return <article className="os-repository-card" key={repo.id}><div className="os-repository-top"><h4><a href={url} target="_blank" rel="noreferrer">{repo.name}</a></h4><span>{repo.language || 'Language not set'}</span></div><p>{repo.description || 'No public description provided.'}</p><div className="os-repository-meta"><span>★ {Number.isFinite(repo.stargazers_count) ? repo.stargazers_count : 0}</span><span>⑂ {Number.isFinite(repo.forks_count) ? repo.forks_count : 0}</span><span>Updated {repo.updated_at ? new Date(repo.updated_at).toLocaleDateString() : 'date unavailable'}</span></div></article>
        })}
      </div>
      <section className="os-github-activity"><div className="os-github-activity-head"><h4>Recent public activity</h4>{updatedAt && <span>Cached {new Date(updatedAt).toLocaleTimeString()}</span>}</div>{events.length ? <ul>{events.map((event) => <li key={event.id}><span>{event.type.replace(/Event$/, '')}</span><a href={`https://github.com/${event.repo.name}`} target="_blank" rel="noreferrer">{event.repo.name}</a><time dateTime={event.created_at}>{new Date(event.created_at).toLocaleDateString()}</time></li>)}</ul> : <p>Public event data was unavailable or no recent events were returned. Contribution totals are not inferred from public events.</p>}</section>
      <footer className="os-github-footer">{remaining !== null && <span>API requests remaining: {remaining}</span>}<span>Contribution totals are omitted; unauthenticated REST events do not provide a complete contribution count.</span></footer>
    </div>
  )
}
