export default function Footer() {
  return (
    <footer className="bg-charcoal-footer">
      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-body text-sm text-offwhite/60">© 2026 Ryan Crabtree</p>
        <div className="flex items-center gap-5">
          <a
            href="https://www.linkedin.com/in/ryancrabtreeproduct/"
            target="_blank"
            rel="noreferrer"
            className="font-body text-sm text-offwhite/60 hover:text-sage transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://ryancrabtree.me"
            className="font-body text-sm text-offwhite/60 hover:text-sage transition-colors"
          >
            ryancrabtree.me
          </a>
        </div>
      </div>
    </footer>
  )
}
