export default function Footer() {
  const links = ['Home', 'About', 'Portfolio', 'Contact']

  return (
    <footer className="border-t border-border py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div>
            <a href="#home" className="font-display font-bold text-xl tracking-tight">
              <span className="text-gradient">Rio</span>
              <span className="text-text"> Abilaji</span>
            </a>
            <p className="font-body text-xs text-muted mt-1">UI/UX Designer</p>
          </div>

          {/* Nav */}
          <nav className="flex md:flex items-center gap-6">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="font-body text-sm text-text-2 hover:text-text transition-colors"
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="font-mono text-xs text-muted">© 2026 Rio Abilaji. All rights reserved.</p>
            <p className="font-mono text-xs text-muted mt-1">Designed by Rio Abilaji</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
