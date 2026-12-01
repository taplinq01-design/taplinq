import Link from 'next/link';
import { Logo } from './Logo';
import { WhatsAppIcon } from './Icons';
import { whatsappLink } from '@/lib/site';

export function Nav() {
  return (
    <header className="nav">
      <Link href="/" className="nav__brand pill" aria-label="Taplinq home">
        <Logo height={22} />
        <span className="nav__tag">Google reviews, one tap away</span>
      </Link>
      <nav className="nav__links pill" aria-label="Sections">
        <a href="#how">How it works</a>
        <a href="#why">Why NFC + QR</a>
        <a href="#faq">FAQ</a>
      </nav>
      <a className="btn btn--dark nav__cta" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon size={16} />
        <span>Get cards</span>
      </a>
    </header>
  );
}
