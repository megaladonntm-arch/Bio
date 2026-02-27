import { useEffect, useMemo, useState } from 'react'
import './App.css'
import AchievementNodes from './components/AchievementNodes'
import HeaderProfile from './components/HeaderProfile'
import OsintNodes from './components/OsintNodes'
import PinnedProjects from './components/PinnedProjects'
import { achievements } from './data/profile'

function App() {
  const tabs = useMemo(
    () => [
      { id: 'overview', label: 'Overview' },
      { id: 'redevil-achievements', label: 'redevil achievements' },
      { id: 'osint-map', label: 'OSINT' },
    ],
    [],
  )
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    fetch('/.netlify/functions/log-visit', {
      method: 'POST',
      keepalive: true,
    }).catch(() => {})
  }, [])

  return (
    <div className="github-shell">
      <main className="github-layout">
        <HeaderProfile />

        <section className="content-area">
          <nav className="tabs" aria-label="profile tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={tab.id === activeTab ? 'tab active' : 'tab'}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {activeTab === 'overview' ? (
            <>
              <PinnedProjects />

              <section className="panel">
                <div className="panel-head">
                  <h2>Core achievements</h2>
                </div>
                <div className="achievement-list">
                  {achievements.map((item) => (
                    <article className="achievement-row" key={item.title}>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </article>
                  ))}
                </div>
              </section>
            </>
          ) : null}

          {activeTab === 'redevil-achievements' ? <AchievementNodes /> : null}
          {activeTab === 'osint-map' ? <OsintNodes /> : null}
        </section>
      </main>
    </div>
  )
}

export default App
