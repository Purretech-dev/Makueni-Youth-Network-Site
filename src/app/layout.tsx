import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Makueni Youth Network",
  description:
    "Youth-led advocacy, mentorship, education, and civic engagement for young people in Makueni County.",
  metadataBase: new URL("https://makueniyouth.org")
};

const navItems = [
  ["About", "/about"],
  ["Programs", "/programs"],
  ["News & Events", "/news"],
  ["Contact", "/contact"]
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <nav className="nav" aria-label="Main navigation">
            <Link className="brand" href="/">
              <Image
                className="brand-logo"
                src="/makueni-youth-network-logo.jpg"
                alt="Makueni Youth Network"
                width={240}
                height={90}
                priority
              />
            </Link>
            <div className="nav-links">
              {navItems.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
              <Link className="button" href="/contact">
                Partner With Us
              </Link>
            </div>
          </nav>
        </header>
        {children}
        <footer className="footer">
          <div className="section-inner grid three">
            <div>
              <Image
                className="footer-logo"
                src="/makueni-youth-network-logo.jpg"
                alt="Makueni Youth Network"
                width={220}
                height={82}
              />
              <h3>Makueni Youth Network</h3>
              <p>Youth leadership, civic participation, education, and community transformation.</p>
            </div>
            <div>
              <h3>Contact</h3>
              <p>Wote, Makueni County</p>
              <p>info@makueniyouth.org</p>
            </div>
            <div>
              <h3>Action</h3>
              <p>
                <Link href="/contact">Volunteer, partner, or support a youth program.</Link>
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
