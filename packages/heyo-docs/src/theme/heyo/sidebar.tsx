import { ScrollArea } from "@heyo-sh/heyo-ui/components/scroll-area";
import type { SidebarProps } from "../../types";
import { HeyoChangelogNavigation } from "./changelog-navigation";
import { HeyoSidebarNavigation } from "./sidebar-navigation";

/**
 * The sidebar is not a panel: it shares the page background and a single
 * hairline separates it from the content. Search and the group switcher sit in
 * a fixed head, the tree scrolls, external links stay pinned to the bottom.
 */
export function HeyoSidebar({
  changelogUpdates,
  currentPath,
  footer,
  navigation,
  search,
  tabs,
}: SidebarProps) {
  return (
    <aside className="flex h-full min-h-0 w-full flex-1 flex-col bg-sidebar text-sidebar-foreground lg:border-r lg:border-border">
      {search || tabs ? (
        <div className="flex shrink-0 flex-col gap-2 border-b border-border p-2">
          {tabs}
          {search}
        </div>
      ) : null}
      <div className="min-h-0 flex-1">
        <ScrollArea className="h-full">
          {changelogUpdates ? (
            <HeyoChangelogNavigation updates={changelogUpdates} />
          ) : (
            <HeyoSidebarNavigation
              currentPath={currentPath}
              navigation={navigation}
            />
          )}
        </ScrollArea>
      </div>
      {footer}
    </aside>
  );
}
