import type { ReactNode, SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

/**
 * Shared sprite so repeated icons (review stars, arrows) are not inlined
 * hundreds of times in the HTML. Paths live once in IconSprite.
 */
function Icon({
  className,
  href,
  children,
  ...props
}: IconProps & { href: string; children?: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
      {...props}
    >
      <use href={href} />
      {children}
    </svg>
  );
}

export function IconSprite() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      focusable="false"
      className="pointer-events-none absolute h-0 w-0 overflow-hidden"
    >
      <symbol id="icon-phone" viewBox="0 0 24 24">
        <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
      </symbol>
      <symbol id="icon-arrow-up-right" viewBox="0 0 24 24">
        <path d="M7 7h10v10" />
        <path d="M7 17 17 7" />
      </symbol>
      <symbol id="icon-chevron-down" viewBox="0 0 24 24">
        <path d="m6 9 6 6 6-6" />
      </symbol>
      <symbol id="icon-arrow-right" viewBox="0 0 24 24">
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </symbol>
      <symbol id="icon-arrow-down" viewBox="0 0 24 24">
        <path d="M12 5v14" />
        <path d="m19 12-7 7-7-7" />
      </symbol>
      <symbol id="icon-check" viewBox="0 0 24 24">
        <path d="M20 6 9 17l-5-5" />
      </symbol>
      <symbol id="icon-plus" viewBox="0 0 24 24">
        <path d="M5 12h14" />
        <path d="M12 5v14" />
      </symbol>
      <symbol id="icon-star" viewBox="0 0 24 24">
        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
      </symbol>
      <symbol id="icon-pause" viewBox="0 0 24 24">
        <rect x="14" y="3" width="5" height="18" rx="1" />
        <rect x="5" y="3" width="5" height="18" rx="1" />
      </symbol>
      <symbol id="icon-play" viewBox="0 0 24 24">
        <polygon points="6 3 20 12 6 21 6 3" />
      </symbol>
    </svg>
  );
}

export function IconPhone({ className, ...props }: IconProps) {
  return <Icon href="#icon-phone" className={className} {...props} />;
}

export function IconArrowUpRight({ className, ...props }: IconProps) {
  return <Icon href="#icon-arrow-up-right" className={className} {...props} />;
}

export function IconChevronDown({ className, ...props }: IconProps) {
  return <Icon href="#icon-chevron-down" className={className} {...props} />;
}

export function IconArrowRight({ className, ...props }: IconProps) {
  return <Icon href="#icon-arrow-right" className={className} {...props} />;
}

export function IconArrowDown({ className, ...props }: IconProps) {
  return <Icon href="#icon-arrow-down" className={className} {...props} />;
}

export function IconCheck({ className, ...props }: IconProps) {
  return <Icon href="#icon-check" className={className} {...props} />;
}

export function IconPlus({ className, ...props }: IconProps) {
  return <Icon href="#icon-plus" className={className} {...props} />;
}

export function IconStar({ className, ...props }: IconProps) {
  return <Icon href="#icon-star" className={className} {...props} />;
}

export function IconPause({ className, ...props }: IconProps) {
  return <Icon href="#icon-pause" className={className} {...props} />;
}

export function IconPlay({ className, ...props }: IconProps) {
  return <Icon href="#icon-play" className={className} {...props} />;
}
