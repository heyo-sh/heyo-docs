import type { ComponentProps } from "react";
import { Popover } from "@heyo-sh/heyo-ui/components/popover";

export { Popover as HoverCard };
export const HoverCardContent: typeof Popover.Content = Popover.Content;

/** Inline MDX links keep their destination while opening a preview on hover. */
export function HoverCardTrigger({
  href,
  children,
  target,
  rel,
  delay = 0,
  ...props
}: Omit<ComponentProps<typeof Popover.Trigger>, "children"> &
  Pick<ComponentProps<"a">, "href" | "children" | "target" | "rel">) {
  return (
    <Popover.Trigger
      {...props}
      openOnHover
      delay={delay}
      nativeButton={!href}
      render={href ? <a href={href} target={target} rel={rel} /> : undefined}
    >
      {children}
    </Popover.Trigger>
  );
}
