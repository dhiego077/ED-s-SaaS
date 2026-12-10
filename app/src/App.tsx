import { Activity, ArrowUpRight, ClipboardList, LayoutDashboard, Package, Settings, ShoppingBag, Users, UtensilsCrossed } from 'lucide-react'
import { isSupabaseConfigured } from './lib/supabase'

const menu = [
  { label: 'Visão geral', icon: LayoutDashboard, active: true },
  { label: 'Pedidos', icon: ClipboardList },
  { label: 'Cardápio', icon: UtensilsCrossed },
  { label: 'Estoque', icon: Package },
  { label: 'Clientes', icon: Users },
  { label: 'Configurações', icon: Settings },
]

function App() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="/" aria-label="ED's Eats">
          <span className="brand-mark">ED</span>
          <span>ED's Eats<small>PAINEL DO LOJISTA</small></span>
        </a>
        <div className="workspace-label">MENU PRINCIPAL</div>
        <nav className="side-nav">
          {menu.map(({ label, icon: Icon, active }) => (
            <a className={active ? 'nav-link active' : 'nav-link'} href="#" key={label} aria-current={active ? 'page' : undefined}>
              <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
            </a>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><strong>Precisa de ajuda?</strong><p>Estamos preparando uma experiência simples para sua operação.</p><a href="https://github.com/dhiego077/ED-s-SaaS">Acompanhar projeto <ArrowUpRight size={14}/></a></div>
          <span className="version">ED's Eats · ambiente de desenvolvimento</span>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">Painel <span>/</span> Visão geral</div>
          <div className="topbar-right"><span className="status-dot"/>{isSupabaseConfigured ? 'Conexão configurada' : 'Ambiente ainda não conectado'}</div>
        </header>

        <section className="page-content">
          <div className="welcome-row">
            <div><div className="eyebrow">PAINEL DE CONTROLE</div><h1>Visão geral</h1><p>Acompanhe a operação da sua loja em um só lugar.</p></div>
            <button className="date-button" type="button">Período: hoje <span>⌄</span></button>
          </div>

          <div className="setup-alert">
            <div className="alert-icon"><Activity size={20}/></div>
            <div><strong>Estamos preparando sua loja</strong><p>Este painel é a estrutura inicial. Os indicadores serão conectados ao banco depois da configuração segura da empresa e do acesso.</p></div>
            <span className="dev-tag">PRÉVIA</span>
          </div>

          <div className="metrics-grid">
            <article className="metric-card"><div className="metric-heading">Vendas hoje <ShoppingBag size={17}/></div><strong>—</strong><small>Aguardando conexão dos pedidos</small></article>
            <article className="metric-card"><div className="metric-heading">Pedidos <ClipboardList size={17}/></div><strong>—</strong><small>Os pedidos aparecerão aqui</small></article>
            <article className="metric-card"><div className="metric-heading">Ticket médio <ArrowUpRight size={17}/></div><strong>—</strong><small>Calculado com vendas confirmadas</small></article>
          </div>

          <div className="content-grid">
            <section className="surface chart-placeholder"><div className="surface-title"><div><h2>Resumo de vendas</h2><p>Desempenho do período selecionado</p></div><span className="muted-chip">Sem dados ainda</span></div><div className="empty-chart"><div className="chart-lines"><i/><i/><i/><i/></div><div className="chart-message"><span className="chart-icon"><Activity size={22}/></span><strong>Seus resultados aparecerão aqui</strong><p>Assim que sua loja estiver conectada e receber pedidos.</p></div></div></section>
            <section className="surface next-steps"><div className="surface-title"><div><h2>Próximas etapas</h2><p>Configuração inicial da plataforma</p></div></div><ol><li><span className="step-number done">1</span><div><strong>Fundação do projeto</strong><small>Estrutura e arquitetura definidas</small></div><span className="check">✓</span></li><li><span className="step-number">2</span><div><strong>Conectar banco de dados</strong><small>Configurar o projeto Supabase</small></div></li><li><span className="step-number">3</span><div><strong>Login e cadastro da loja</strong><small>Autenticação e isolamento por empresa</small></div></li></ol></section>
          </div>
          <footer>ED's Eats <span>•</span> Plataforma em desenvolvimento</footer>
        </section>
      </main>
    </div>
  )
}

export default App
