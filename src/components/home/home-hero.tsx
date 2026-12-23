import { SiteLink } from '@/components/site-link';
import { IconArrowDown, IconArrowUpRight } from '@/components/icons';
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
          {'& floor remodeling,'}
          <br />
          then restoration.
          <br />
          <em>Beautifully lived in.</em>
        </h1>
        <p className="kitchen-description">
          We remodel kitchens, bathrooms, and floors across Greater Houston,
          then handle restoration when water is in the house. Start with{' '}
          <SiteLink href="/water-damage-restoration">water damage restoration</SiteLink>.
          {' '}
          <SiteLink href="/kitchen-remodeling">Kitchen remodeling</SiteLink>,{' '}
          <SiteLink href="/bathroom-remodeling">bathroom remodeling</SiteLink>, and{' '}
          <SiteLink href="/wood-flooring">wood</SiteLink>,{' '}
          <SiteLink href="/tile-flooring">tile</SiteLink>,{' '}
          <SiteLink href="/vinyl-flooring">vinyl</SiteLink>, and{' '}
          <SiteLink href="/laminate-flooring">laminate flooring</SiteLink> are here too.
          Storm, fire, and insurance-claims work are on our{' '}
          <SiteLink href="/restoration">Houston restoration services</SiteLink> page.
          Elite Restorations is a family-owned{' '}
          <SiteLink href="/restoration-company-houston">Houston restoration company</SiteLink> in Texas.
          After a hurricane, hailstorm, or freeze, see{' '}
          <SiteLink href="/houston-storm-damage">Houston storm damage help</SiteLink>.
          {' '}Not sure which one you need tonight? Read{' '}
          <SiteLink href="/restoration-vs-remodel">restoration or a remodel</SiteLink>.
        </p>
        <div className="kitchen-actions">
          <SiteLink className="kitchen-primary" href={ctaHref}>
            Start your project <IconArrowUpRight className="size-[18px]" aria-hidden />
          </SiteLink>
          <SiteLink className="kitchen-secondary" href="/projects">
            Explore our work <IconArrowUpRight className="size-4" aria-hidden />
          </SiteLink>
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
          <small>Then restoration and water damage</small>
        </p>
        <a href="#manifesto" aria-label="Scroll to our approach">
          <IconArrowDown className="size-[18px]" />
        </a>
      </div>
    </section>
  );
}
