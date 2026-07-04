const links = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-charcoal">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-3">
          <img
            src="/avatar.jpg"
            alt="Ryan Crabtree"
            className="w-9 h-9 rounded-full object-cover border border-sage/40"
          />
          <span className="font-body font-medium text-offwhite">Ryan Crabtree</span>
        </a>

        <div className="hidden sm:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-sm text-offwhite/80 hover:text-offwhite transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#work"
            className="font-body text-sm font-medium bg-sage text-offwhite px-4 py-2 rounded-full hover:opacity-90 transition-opacity"
          >
            View my work
          </a>
        </div>
      </nav>
    </header>
  )
}
