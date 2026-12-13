import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { KitchenSlideshow } from './kitchen-slideshow';
import { WinterPipeBanner } from './winter-pipe-banner';
import { ctaHref, site } from '@/lib/site';
import './kitchen-hero.css';

export function HomeHero() {
  return (
    <section aria-labelledby="hero-heading" className="kitchen-hero">
      <KitchenSlideshow />
      <div className="kitchen-shade" />
      <WinterPipeBanner />
      <div className="kitchen-copy gutter">
        <p className="kitchen-eyebrow">
          <span />
          Remodeling & restoration · Greater Houston
        </p>
        <h1 id="hero-heading">
          West Houston kitchen, bath
          <br />
          {'& floor remodeling.'}
          <br />
          <em>Beautifully lived in.</em>
        </h1>
        <p className="kitchen-description">
          We remodel kitchens and bathrooms across Greater Houston. When water
          is in the house, start with{' '}
          <Link href="/water-damage-restoration">water damage restoration</Link>.
          {' '}
          <Link href="/kitchen-remodeling">Kitchen remodeling</Link>,{' '}
          <Link href="/bathroom-remodeling">bathroom remodeling</Link>, and{' '}
          <Link href="/wood-flooring">wood</Link>,{' '}
          <Link href="/tile-flooring">tile</Link>,{' '}
          <Link href="/vinyl-flooring">vinyl</Link>, and{' '}
          <Link href="/laminate-flooring">laminate flooring</Link> are here too.
          Storm, fire, and insurance-claims work are on our{' '}
          <Link href="/restoration">Houston restoration services</Link> page.
          Elite Restorations is a family-owned{' '}
          <Link href="/restoration-company-houston">restoration company in Houston</Link>, Texas.
          After a hurricane, hailstorm, or freeze, see{' '}
          <Link href="/houston-storm-damage">Houston storm damage help</Link>.
          {' '}Not sure which one you need tonight? Read{' '}
          <Link href="/restoration-vs-remodel">restoration or a remodel</Link>.
        </p>
        <div className="kitchen-actions">
          <Link className="kitchen-primary" href={ctaHref}>
            Start your project <ArrowUpRight size={18} aria-hidden />
          </Link>
          <Link className="kitchen-secondary" href="/projects">
            Explore our work <ArrowUpRight size={16} aria-hidden />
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
          KITCHENS, BATHS, AND FLOORS
          <br />
          <small>Water damage when it is in the house</small>
        </p>
        <a href="#manifesto" aria-label="Scroll to our approach">
          <ArrowDown size={18} />
        </a>
      </div>
    </section>
  );
}
