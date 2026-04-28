const footerLinks = ['Legal Notice', 'Privacy Policy', 'Accessibility', 'Contact'];

function Footer() {
  return (
    <footer className="border-t border-outline-variant/70 bg-white px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 text-center text-xs tracking-wide text-primary md:flex-row md:text-left">
        <div className="text-lg font-bold tracking-tight">Lumina Law</div>
        <div className="flex flex-wrap justify-center gap-6 text-slate-400">
          {footerLinks.map((link) => (
            <a key={link} href="#top" className="underline decoration-amber underline-offset-4 transition hover:text-primary">
              {link}
            </a>
          ))}
        </div>
        <p className="text-slate-700">© 2026 Lumina Law. Precision in practice, empathy in resolution.</p>
      </div>
    </footer>
  );
}

export default Footer;
