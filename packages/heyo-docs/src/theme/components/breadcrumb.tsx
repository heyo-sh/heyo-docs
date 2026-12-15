import { Breadcrumb } from "@heyo-sh/heyo-ui/components/breadcrumb";
import { DocsLink } from "../../components/docs-link";
import type { BreadcrumbProps } from "../../types";

export function DocumentationBreadcrumb({ items, label }: BreadcrumbProps) {
  return (
    <Breadcrumb
      className="min-w-0 flex-1 overflow-hidden px-4"
      items={
        items?.length
          ? items.map((item) => ({
              ...item,
              render: item.href ? <DocsLink href={item.href} /> : <span />,
            }))
          : [{ label }]
      }
    />
  );
}
