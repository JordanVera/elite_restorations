import { SiteLink } from "@/components/site-link";

import { cx } from "@/lib/cx";
import { localeSwitch } from "@/lib/i18n";

export function LanguageSwitchLinks({
  pathname,
  className,
  labels = "short",
}: {
  pathname: string;
  className?: string;
  labels?: "short" | "full";
}) {
  const { current, en, es } = localeSwitch(pathname);
  const label = current === "es" ? "Idioma" : "Language";
  const enText = labels === "full" ? "English" : "EN";
  const esText = labels === "full" ? "Español" : "ES";

  return (
    <nav
      aria-label={label}
      className={cx(
        "inline-flex items-center gap-0.5 font-medium",
        labels === "full"
          ? "text-base normal-case tracking-normal"
          : "text-[0.75rem] uppercase tracking-[0.14em] md:text-[0.72rem]",
        className,
      )}
    >
      <SiteLink
        href={en}
        hrefLang="en-US"
        lang="en"
        aria-label={enText === "EN" ? "EN, English" : "English"}
        aria-current={current === "en" ? "page" : undefined}
        className={cx(
          "inline-flex min-h-11 min-w-11 items-center justify-start px-1.5 md:min-w-0",
          current === "en"
            ? "text-accent-ink underline decoration-accent-ink underline-offset-4"
            : "hover:text-accent-ink",
        )}
      >
        {enText}
      </SiteLink>
      <span aria-hidden className="text-muted-foreground">
        /
      </span>
      <SiteLink
        href={es}
        hrefLang="es-US"
        lang="es"
        aria-label={esText === "ES" ? "ES, Español" : "Español"}
        aria-current={current === "es" ? "page" : undefined}
        className={cx(
          "inline-flex min-h-11 min-w-11 items-center justify-start px-1.5 md:min-w-0",
          current === "es"
            ? "text-accent-ink underline decoration-accent-ink underline-offset-4"
            : "hover:text-accent-ink",
        )}
      >
        {esText}
      </SiteLink>
    </nav>
  );
}
