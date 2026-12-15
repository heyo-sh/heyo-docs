"use client";

import { Command, type CommandItem } from "@heyo-sh/heyo-ui/components/command";
import { useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";

import { DocsLink } from "../../components/docs-link";
import type { SearchDocument, SearchProps } from "../../types";
import { SearchGlyph } from "./glyphs";

export function HeyoSearchTrigger({ onClick }: { onClick: () => void }) {
  return (
    <button
      aria-haspopup="dialog"
      aria-keyshortcuts="Control+K Meta+K"
      aria-label="Search documentation"
      className="flex h-8 w-full cursor-pointer items-center gap-2 rounded-lg bg-card px-2.5 text-sm text-muted-foreground shadow-xs ring-1 ring-border transition-colors duration-100 hover:bg-muted hover:text-foreground focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-ring"
      onClick={onClick}
      type="button"
    >
      <SearchGlyph className="size-3.5 shrink-0" />
      <span className="min-w-0 flex-1 truncate text-left">
        Search documentation
      </span>
      <span aria-hidden="true">
        <Command.Shortcut keys="mod+k" />
      </span>
    </button>
  );
}

export function docsCommandItem(page: SearchDocument): CommandItem {
  return {
    value: page.slug,
    label: page.title,
    description: page.description,
    keywords: [
      page.slug,
      ...(page.tableOfContents ?? []).map((heading) => heading.title),
      page.searchContent ?? "",
    ],
  };
}

export function HeyoSearch({
  pages,
  open,
  onOpenChange,
}: SearchProps & { open: boolean; onOpenChange: (open: boolean) => void }) {
  const items = useMemo(() => pages.map(docsCommandItem), [pages]);
  const [destination, setDestination] = useState<string>();
  const link = useRef<HTMLAnchorElement>(null);

  return (
    <>
      <Command
        items={items}
        open={open}
        onOpenChange={onOpenChange}
        placeholder="Search documentation"
        emptyMessage="No matching pages"
        onSelect={({ value }) => {
          // Command items are actions. Commit the selected href before clicking
          // the host's link so both client-side routers and static sites work.
          flushSync(() => setDestination(value));
          link.current?.click();
        }}
      />
      {destination && <DocsLink hidden href={destination} ref={link} />}
    </>
  );
}
