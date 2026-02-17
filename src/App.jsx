import React, { useState } from 'react'
import {
  Share2,
  ExternalLink,
  Settings,
  LayoutDashboard,
  User,
  Youtube,
  Twitch,
  Facebook,
  Twitter as XIcon,
  Instagram,
  Activity,
  Zap,
  CheckCircle2,
  Lock,
  History,
  Users,
  Video,
  Monitor,
  Cpu,
  RefreshCw,
  MessageSquare
} from 'lucide-react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [streamUrl, setStreamUrl] = useState('')
  const [isBroadcasting, setIsBroadcasting] = useState(false)
  const [notifications, setNotifications] = useState([])
  const [platforms, setPlatforms] = useState([
    { id: 'youtube', name: 'YouTube', icon: Youtube, connected: true, active: true },
    { id: 'twitch', name: 'Twitch', icon: Twitch, connected: true, active: true },
    { id: 'facebook', name: 'Facebook', icon: Facebook, connected: true, active: false },
    { id: 'x', name: 'X / Twitter', icon: XIcon, connected: true, active: true },
    { id: 'instagram', name: 'Instagram', icon: Instagram, connected: false, active: false },
  ])

  const addNotification = (text, type = 'info') => {
    const id = Date.now()
    setNotifications(prev => [...prev, { id, text, type }])
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id))
    }, 4000)
  }

  const togglePlatform = (id) => {
    setPlatforms(platforms.map(p =>
      p.id === id ? { ...p, active: !p.active } : p
    ))
    const platform = platforms.find(p => p.id === id)
    if (platform) {
      addNotification(`${platform.name} ${!platform.active ? 'ativado' : 'desativado'}`, 'info')
    }
  }

  const connectPlatform = (id) => {
    const platform = platforms.find(p => p.id === id)
    addNotification(`A ligar ao ${platform.name}...`, 'info')

    setTimeout(() => {
      setPlatforms(platforms.map(p =>
        p.id === id ? { ...p, connected: true, active: true } : p
      ))
      addNotification(`${platform.name} ligado com sucesso!`, 'success')
    }, 1500)
  }

  const isValidUrl = (url) => {
    if (!url) return false
    const pattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/
    return pattern.test(url)
  }

  const getHostname = (url) => {
    try {
      let cleanUrl = url
      if (!url.startsWith('http')) cleanUrl = 'https://' + url
      return new URL(cleanUrl).hostname
    } catch (e) {
      return ''
    }
  }

  const handleBroadcast = () => {
    if (!streamUrl) return addNotification('Por favor, insira o link da sua live!', 'error')
    if (!isValidUrl(streamUrl)) return addNotification('Link de transmissão inválido!', 'error')

    setIsBroadcasting(true)
    addNotification('A iniciar sincronização multi-plataforma...', 'info')

    setTimeout(() => {
      setIsBroadcasting(false)
      addNotification('Link partilhado com sucesso em todas as plataformas!', 'success')
    }, 3000)
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'perfil':
        return (
          <div className="glass" style={{ padding: '2rem', textAlign: 'center' }}>
            <div className="user-avatar-large neon-border" style={{ margin: '0 auto 1.5rem', width: '100px', height: '100px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-card)' }}>
              <User size={64} color="var(--primary-neon)" />
            </div>
            <h2 className="neon-text">Streamer Pro</h2>
            <p style={{ color: 'var(--text-dim)' }}>Membro desde: Fevereiro 2024</p>
            <div style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '1rem' }}>
              <div className="glass" style={{ padding: '1rem' }}>
                <h3 style={{ fontSize: '1.5rem' }}>1.2k</h3>
                <span>Seguidores</span>
              </div>
              <div className="glass" style={{ padding: '1rem' }}>
                <h3 style={{ fontSize: '1.5rem' }}>45h</h3>
                <span>Tempo de Live</span>
              </div>
            </div>
          </div>
        )
      case 'analiticas':
        return (
          <div className="glass" style={{ padding: '2rem' }}>
            <h2 className="neon-text" style={{ marginBottom: '1.5rem' }}>Desempenho Semanal</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[80, 45, 90, 60].map((h, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ width: '40px', fontSize: '0.8rem' }}>DIA {i + 1}</span>
                  <div style={{ flex: 1, height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}>
                    <div style={{ height: '100%', width: `${h}%`, background: 'var(--accent-gradient)', borderRadius: '4px' }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      case 'definicoes':
        return (
          <div className="glass" style={{ padding: '2rem' }}>
            <h2 className="neon-text" style={{ marginBottom: '1.5rem' }}>Definições de Sistema</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Modo Escuro Ativo</span>
                <div style={{ width: '40px', height: '20px', background: 'var(--primary-neon)', borderRadius: '10px' }}></div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Notificações Desktop</span>
                <div style={{ width: '40px', height: '20px', background: 'rgba(255,255,255,0.1)', border: '1px solid var(--glass-border)', borderRadius: '10px' }}></div>
              </div>
            </div>
          </div>
        )
      default:
        return (
          <>
            <header className="hero-section">
              <div className="status-badge neon-border"><Video size={14} /> LIVE MONITOR ACTIVE</div>
              <h1 className="neon-text">MISSION CONTROL</h1>
              <p>StreamShare Unity Engine v3.0 - Quantum Sync Enabled</p>
            </header>

            <div className="metrics-grid">
              <div className="metric-card glass">
                <Users size={20} color="var(--secondary-neon)" />
                <div className="metric-info">
                  <span className="metric-value">1,248</span>
                  <span className="metric-label">Viewers</span>
                </div>
              </div>
              <div className="metric-card glass">
                <Activity size={20} color="#10b981" />
                <div className="metric-info">
                  <span className="metric-value">02:45:12</span>
                  <span className="metric-label">Uptime</span>
                </div>
              </div>
              <div className="metric-card glass">
                <Zap size={20} color="#ef4444" />
                <div className="metric-info">
                  <span className="metric-value">0.02%</span>
                  <span className="metric-label">Dropped</span>
                </div>
              </div>
              <div className="metric-card glass">
                <Cpu size={20} color="var(--primary-neon)" />
                <div className="metric-info">
                  <span className="metric-value">12%</span>
                  <span className="metric-label">CPU Load</span>
                </div>
              </div>
            </div>

            <section className="input-container glass" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-dim)', fontWeight: '600', letterSpacing: '1px' }}>
                    BROADCAST SIGNAL SOURCE
                  </label>
                  <span style={{ fontSize: '0.7rem', color: 'var(--secondary-neon)' }}>Tier: Premium</span>
                </div>
                <input
                  type="text"
                  className="input-futuristic"
                  placeholder="Insert stream uplink URL..."
                  value={streamUrl}
                  onChange={(e) => setStreamUrl(e.target.value)}
                />
              </div>

              <div className="preview-card glass">
                {isValidUrl(streamUrl) ? (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                    <div className="pulse-ring">
                      <CheckCircle2 color="var(--secondary-neon)" size={48} />
                    </div>
                    <span className="neon-text" style={{ fontSize: '0.9rem' }}>Uplink Established: {getHostname(streamUrl)}</span>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                    <Monitor size={48} className={streamUrl ? 'pulsate-red' : 'dim-icon'} />
                    <span style={{ fontSize: '0.85rem', opacity: 0.7 }}>
                      {streamUrl ? 'SIGNAL ERROR - INVALID SOURCE' : 'AWAITING UPLINK SIGNAL...'}
                    </span>
                  </div>
                )}
              </div>
            </section>

            <section className="platforms-section">
              <div className="platforms-title">
                <h2 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <RefreshCw size={20} className={isBroadcasting ? 'spin' : ''} />
                  Sync Nodes
                </h2>
                <span className="neon-text">{platforms.filter(p => p.active).length} ACTIVE</span>
              </div>

              <div className="platforms-grid">
                {platforms.map(platform => (
                  <div
                    key={platform.id}
                    className={`platform-card net-card glass ${platform.connected ? 'connected' : ''} ${platform.active ? 'active' : ''}`}
                    onClick={() => platform.connected ? togglePlatform(platform.id) : connectPlatform(platform.id)}
                  >
                    <div className="platform-icon-wrapper">
                      <platform.icon size={28} />
                    </div>
                    <div className="platform-details">
                      <span className="platform-name">{platform.name}</span>
                      <span className="platform-status">
                        {platform.connected ? (platform.active ? 'SYNCHRONIZED' : 'STANDBY') : 'NODE OFFLINE'}
                      </span>
                    </div>
                    {!platform.connected && (
                      <div className="lock-overlay">
                        <Lock size={14} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </>
        )
    }
  }

  return (
    <div className="app-container">
      {/* Notifications Layer */}
      <div className="notifications-container">
        {notifications.map(n => (
          <div key={n.id} className={`notification glass ${n.type}`}>
            {n.text}
          </div>
        ))}
      </div>

      {/* Sidebar */}
      <aside className="sidebar glass">
        <div className="logo-container">
          <div className="logo-icon neon-border"><Video size={24} /></div>
          <div className="logo-text">
            <span className="neon-text">STREAMSHARE</span>
            <span className="logo-subtext">UNITY v3.0</span>
          </div>
        </div>

        <div className="user-profile-mini glass">
          <div className="mini-avatar neon-border"><User size={20} /></div>
          <div className="mini-info">
            <span className="mini-name">Commander X</span>
            <span className="mini-tier">Premium Tier</span>
          </div>
        </div>

        <nav className="nav-group">
          <span className="nav-label">NAVIGATION</span>
          <a className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}><LayoutDashboard size={20} /> Dashboard</a>
          <a className={`nav-item ${activeTab === 'perfil' ? 'active' : ''}`} onClick={() => setActiveTab('perfil')}><Users size={20} /> Accounts</a>
          <a className={`nav-item ${activeTab === 'analiticas' ? 'active' : ''}`} onClick={() => setActiveTab('analiticas')}><History size={20} /> History</a>
          <a className={`nav-item ${activeTab === 'definicoes' ? 'active' : ''}`} onClick={() => setActiveTab('definicoes')}><Settings size={20} /> Settings</a>
        </nav>

        <div className="usage-meter">
          <div className="meter-label">
            <span>Bandwidth Usage</span>
            <span>85%</span>
          </div>
          <div className="meter-bar">
            <div className="meter-fill" style={{ width: '85%' }}></div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {renderContent()}
      </main>

      {/* Action Bar */}
      <footer className="broadcast-bar">
        <div className="status-indicator">
          <div className={`status-dot ${isBroadcasting ? 'live' : ''}`}></div>
          <span style={{ fontWeight: '500' }}>
            {isBroadcasting ? 'A TRANSMITIR...' : 'SISTEMA PRONTO'}
          </span>
        </div>

        <button
          className="btn-primary"
          onClick={handleBroadcast}
          disabled={isBroadcasting}
        >
          {isBroadcasting ? 'A PARTILHAR...' : 'ATIVAR BROADCAST'}
          <Share2 size={18} />
        </button>
      </footer>
    </div>
  )
}

export default App

