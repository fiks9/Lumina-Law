import { MenuIcon } from './icons.jsx';

const navLinks = ['Our Approach', 'Divorce', 'Property Division', 'About Us'];

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-outline-variant/70 bg-white/90 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8">
        <a href="#top" className="text-lg font-bold tracking-tight text-primary sm:text-xl">
          Lumina Law
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replaceAll(' ', '-')}`}
              className="text-[0.72rem] font-bold uppercase leading-none tracking-[0.18em] text-slate-500 transition-colors hover:text-secondary"
            >
              {link}
            </a>
          ))}
        </div>
        <a
          href="#consultation"
          className="hidden rounded bg-primary px-6 py-3 text-[0.72rem] font-bold uppercase leading-none tracking-[0.18em] text-white shadow-button transition hover:bg-amber hover:text-primary md:inline-flex"
        >
          Free Consultation
        </a>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded border border-outline-variant text-primary md:hidden"
          aria-label="Open navigation"
        >
          <MenuIcon />
        </button>
      </nav>
    </header>
  );
}

export default Header;
