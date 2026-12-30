const NAV_LINKS = [['Projects','#work'],['Demos','#playground'],['About','#about'],['Experience','#experience'],['Skills','#skills'],['Education','#education'],['Contact','#contact']]

export function SiteNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4 md:px-10">
        <a href="#top" className="text-sm font-semibold">Rabiya Basri</a>
        <ul className="flex flex-wrap gap-x-5 gap-y-1">{NAV_LINKS.map(([label,href]) => <li key={href}><a href={href} className="text-sm text-muted-foreground hover:text-foreground">{label}</a></li>)}</ul>
      </nav>
    </header>
  )
}
