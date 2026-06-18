export default function SiteHeader() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-white/10 text-white">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="text-xl font-bold tracking-tight">TERMINAL</div>
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <a href="#" className="hover:text-lime-400 transition-colors">System</a>
          <a href="#" className="hover:text-lime-400 transition-colors">Markets</a>
          <a href="#" className="hover:text-lime-400 transition-colors">Featured Resources</a>
          <a href="#" className="hover:text-lime-400 transition-colors">About</a>
        </nav>
        <div className="flex items-center space-x-4">
          <button className="hidden md:block text-sm font-medium hover:text-lime-400 transition-colors">DEMO</button>
          <button className="bg-lime-400 text-accent px-4 py-2 rounded font-medium text-sm hover:bg-lime-300 transition-colors">CONTACT</button>
        </div>
      </div>
    </header>
  );
}
