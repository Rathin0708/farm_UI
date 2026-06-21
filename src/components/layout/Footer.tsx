import { SITE, NAV_LINKS } from "@/lib/constants";
import { LogoMarquee } from "@/components/ui/LogoMarquee";

/**
 * Site footer with navigation, marquee, and legal.
 */
export function Footer() {
  return (
    <footer className="border-t border-sand-400/10 bg-forest-950">
      <div className="py-12">
        <LogoMarquee speed={40} />
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-semibold text-sand-100">
              {SITE.name}
            </h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-sand-400">
              {SITE.description} For your crops. For the planet. For healthier
              animals.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-medium tracking-widest text-sand-500 uppercase">
              Navigate
            </h4>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    data-cursor="link"
                    className="text-sm text-sand-400 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-medium tracking-widest text-sand-500 uppercase">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-sand-400">
              <li>hello@farmminerals.com</li>
              <li>San Francisco, CA</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-sand-400/10 pt-8 sm:flex-row">
          <p className="text-xs text-sand-500">
            © {new Date().getFullYear()} Farm Minerals Inc. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-sand-500">
            <a href="#" data-cursor="link" className="hover:text-accent">
              Privacy
            </a>
            <a href="#" data-cursor="link" className="hover:text-accent">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
