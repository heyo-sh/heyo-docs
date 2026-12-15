import { DocsLink } from "./docs-link";
import { Button } from "./ui/button";
import type { HeaderNavigationItem } from "../types";

/**
 * The serialisable default implementation for theme header navigation slots.
 *
 * heyo-ui's `link` buttons have no padding and its sizes step from 12px to
 * 14px text, so the row spaces the links itself and keeps them at the
 * header's 13px, the size of the breadcrumb beside them.
 */
export function HeaderNavigation({ items }: { items: HeaderNavigationItem[] }) {
  if (!items.length) return null;
  return (
    <nav
      aria-label="Primary navigation"
      className="heyo-docs-header-links mr-2 flex items-center gap-4"
    >
      {items.map((item) => {
        const external = /^(?:https?:)?\/\//.test(item.href);
        return (
          <Button
            className="text-sm"
            key={`${item.label}:${item.href}`}
            nativeButton={false}
            render={
              <DocsLink
                href={item.href}
                {...(external ? { rel: "noreferrer", target: "_blank" } : {})}
              />
            }
            variant={item.variant}
          >
            {item.label}
          </Button>
        );
      })}
    </nav>
  );
}
