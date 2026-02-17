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
  const [streamUrl, setStreamUrl] = useState('')
  const [isBroadcasting, setIsBroadcasting] = useState(false)
  const [platforms, setPlatforms] = useState([
    { id: 'youtube', name: 'YouTube', icon: Youtube, connected: true, active: true },
    { id: 'twitch', name: 'Twitch', icon: Twitch, connected: true, active: true },
    { id: 'facebook', name: 'Facebook', icon: Facebook, connected: true, active: false },
    { id: 'x', name: 'X / Twitter', icon: XIcon, connected: true, active: true },
    { id: 'instagram', name: 'Instagram', icon: Instagram, connected: false, active: false },
  ])

  const togglePlatform = (id) => {
    setPlatforms(platforms.map(p =>
      p.id === id ? { ...p, active: !p.active } : p
    ))
  }

  const isValidUrl = (url) => {
    try {
      new URL(url);
      return true;
    } catch (e) {
      return false;
    }
  }

  const getHostname = (url) => {
    try {
      return new URL(url).hostname;
    } catch (e) {
      return '';
    }
  }

  const handleBroadcast = () => {
    if (!streamUrl) return alert('Por favor, insira o link da sua live!')
    if (!isValidUrl(streamUrl)) return alert('Por favor, insira um link válido!')

    setIsBroadcasting(true)
    setTimeout(() => {
      setIsBroadcasting(false)
      alert('Link partilhado com sucesso em todas as plataformas selecionadas!')
    }, 2000)
  }

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar glass">
        <div className="logo neon-text">STREAMSHARE</div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <a className="nav-item active"><LayoutDashboard size={20} /> Dashboard</a>
          <a className="nav-item"><User size={20} /> Perfil</a>
          <a className="nav-item"><Activity size={20} /> Analíticas</a>
          <a className="nav-item"><Settings size={20} /> Definições</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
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
              placeholder="https://youtube.com/live/..."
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
                <span>{streamUrl ? 'URL Inválida' : 'A aguardar link da transmissão...'}</span>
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
                onClick={() => platform.connected && togglePlatform(platform.id)}
                style={{ opacity: platform.connected ? 1 : 0.5 }}
              >
                <platform.icon size={32} color={platform.active ? 'var(--primary-neon)' : 'white'} />
                <span style={{ fontSize: '0.85rem' }}>{platform.name}</span>
                {!platform.connected && (
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>Ligar</span>
                )}
              </div>
            ))}
          </div>
        </section>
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

