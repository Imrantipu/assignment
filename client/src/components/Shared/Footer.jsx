export default function Footer() {
  return (
    <footer className="footer p-10 bg-neutral text-neutral-content mt-12">
      <aside>
        <p className="font-bold text-lg">CivicFix</p>
        <p className="max-w-sm">Public Infrastructure Issue Reporting System empowering citizens, staff, and admins.</p>
      </aside>
      <nav>
        <header className="footer-title">Product</header>
        <a className="link link-hover" href="/all-issues">All Issues</a>
        <a className="link link-hover" href="/pricing">Pricing</a>
        <a className="link link-hover" href="/about">About</a>
      </nav>
      <nav>
        <header className="footer-title">Support</header>
        <a className="link link-hover" href="#">Help Center</a>
        <a className="link link-hover" href="#">Contact</a>
      </nav>
    </footer>
  );
}
