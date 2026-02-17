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
  CheckCircle2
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
              <h1 className="neon-text">Multi-Broadcast Unity</h1>
              <p>Potencialize o seu alcance. Partilhe a sua live em todas as redes com um clique.</p>
            </header>

            <section className="input-container glass" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                <label style={{ fontSize: '0.9rem', color: 'var(--text-dim)', fontWeight: '500' }}>
                  URL DA LIVE STREAM
                </label>
                <input
                  type="text"
                  className="input-futuristic"
                  placeholder="Ex: youtube.com/live/..."
                  value={streamUrl}
                  onChange={(e) => setStreamUrl(e.target.value)}
                />
              </div>

              <div className="preview-card glass">
                {isValidUrl(streamUrl) ? (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                    <CheckCircle2 color="var(--secondary-neon)" size={48} />
                    <span>Link Detetado: {getHostname(streamUrl)}</span>
                  </div>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Zap size={24} className={streamUrl ? 'pulsate-red' : ''} />
                    <span>{streamUrl ? 'URL Inválida (Introduza um link)' : 'A aguardar link da transmissão...'}</span>
                  </div>
                )}
              </div>
            </section>

            <section className="platforms-section">
              <div className="platforms-title">
                <h2 style={{ fontSize: '1.2rem' }}>Plataformas Sincronizadas</h2>
                <span>{platforms.filter(p => p.active).length} selecionadas</span>
              </div>

              <div className="platforms-grid">
                {platforms.map(platform => (
                  <div
                    key={platform.id}
                    className={`platform-card glass ${platform.connected ? 'connected' : ''} ${platform.active ? 'active' : ''}`}
                    onClick={() => platform.connected ? togglePlatform(platform.id) : connectPlatform(platform.id)}
                  >
                    <platform.icon size={32} color={platform.active ? 'var(--primary-neon)' : 'white'} />
                    <span style={{ fontSize: '0.85rem' }}>{platform.name}</span>
                    {!platform.connected && (
                      <span className="connect-badge">Ligar</span>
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
        <div className="logo neon-text" onClick={() => setActiveTab('dashboard')} style={{ cursor: 'pointer' }}>STREAMSHARE</div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <a className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}><LayoutDashboard size={20} /> Dashboard</a>
          <a className={`nav-item ${activeTab === 'perfil' ? 'active' : ''}`} onClick={() => setActiveTab('perfil')}><User size={20} /> Perfil</a>
          <a className={`nav-item ${activeTab === 'analiticas' ? 'active' : ''}`} onClick={() => setActiveTab('analiticas')}><Activity size={20} /> Analíticas</a>
          <a className={`nav-item ${activeTab === 'definicoes' ? 'active' : ''}`} onClick={() => setActiveTab('definicoes')}><Settings size={20} /> Definições</a>
        </nav>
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

