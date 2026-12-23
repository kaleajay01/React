function Header() {
  return (
    <header className="site-header">
      <div className="header-brand">
        <span className="brand-logo-shell">
          <img alt="TFL logo" className="brand-logo" src="/tfl-logo.png" />
        </span>
        <p className="brand">TRANSFLOWER LEARNING</p>
      </div>
      <div className="header-title">
        <h1>My Curiosity Journey</h1>
        <p>Behavioural Analytics <span aria-hidden="true">·</span> TFLCoMentor</p>
      </div>
    </header>
  )
}

export default Header
