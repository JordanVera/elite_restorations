import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { KitchenSlideshow } from './kitchen-slideshow';
import { ctaHref, site } from '@/lib/site';
import './kitchen-hero.css';

export function HomeHero() {
  return (
    <section aria-labelledby="hero-heading" className="kitchen-hero">
      <KitchenSlideshow />
      <div className="kitchen-shade" />
      <div className="kitchen-copy gutter">
        <p className="kitchen-eyebrow">
          <span />
          Water damage restoration · Greater Houston
        </p>
        <h1 id="hero-heading">
          Houston water damage restoration.{' '}
          <br />
          <em>Baths and floors next.</em>
        </h1>
        <p className="kitchen-description">
          <Link href="/water-damage-restoration">Water damage restoration</Link>{' '}
          comes first.{' '}
          <Link href="/bathroom-remodeling">Bathroom remodeling</Link> and flooring
          are next, and{' '}
          <Link href="/kitchen-remodeling">kitchen remodeling</Link> follows.
          Elite Restorations is a family-owned{' '}
          <Link href="/restoration-company-houston">restoration company in Houston</Link>.
          Storm, fire, and insurance-claims work stay on our{' '}
          <Link href="/restoration">Houston restoration services</Link> page.
          After a hurricane, hailstorm, or freeze, see{' '}
          <Link href="/houston-storm-damage">Houston storm damage help</Link>.
        </p>
        <div className="kitchen-actions">
          <Link className="kitchen-primary" href={ctaHref}>
            Water damage estimate <ArrowUpRight size={18} aria-hidden />
          </Link>
          <Link className="kitchen-secondary" href="/bathroom-remodeling">
            Bathroom remodeling <ArrowUpRight size={16} aria-hidden />
          </Link>
        </div>
      </div>
      <div className="kitchen-footer gutter">
        <p>
          Family owned <span> / </span> Since {site.founded}
          <br />
          <small>{site.locality}</small>
        </p>
        <p className="kitchen-materials">
          WATER, BATHS, AND FLOORS
          <br />
          <small>Kitchen remodeling follows</small>
        </p>
        <a href="#manifesto" aria-label="Scroll to our approach">
          <ArrowDown size={18} />
        </a>
      </div>
    </section>
  );
}
