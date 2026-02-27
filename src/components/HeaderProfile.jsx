import { profile, stats } from '../data/profile'

function HeaderProfile() {
  return (
    <aside className="sidebar-card">
      <div className="avatar-large" aria-label="avatar">
        <img src="/avatar.png" alt="redevil avatar" />
      </div>

      <h1>{profile.nickname}</h1>
      <p className="username">{profile.username}</p>
      <p className="role">{profile.role}</p>
      <p className="tagline">{profile.tagline}</p>

      <p className="follow-line">
        <strong>{profile.followers}</strong> followers - <strong>{profile.following}</strong> following
      </p>

      <div className="stats-stack">
        {stats.map((item) => (
          <article key={item.label} className="side-stat">
            <p>{item.label}</p>
            <h3>{item.value}</h3>
          </article>
        ))}
      </div>
    </aside>
  )
}

export default HeaderProfile
