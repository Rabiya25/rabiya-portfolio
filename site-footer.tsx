export function SiteFooter() {
 const currentYear = new Date().getFullYear()
 return <footer className="border-t border-border bg-background"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-5 py-7 font-mono text-[9px] uppercase tracking-widest text-muted-foreground md:flex-row md:px-10"><p>Rabiya Basri / Software Engineer · C#/.NET · Unity</p><p>© {currentYear} Rabiya Basri. All rights reserved.</p></div></footer>
}
