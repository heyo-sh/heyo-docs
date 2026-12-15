import { useState } from "react";

import {
  adjacentPages,
  changelogGroupForPage,
  navigationGroupContainsPath,
  navigationPages,
  navigationSectionPathForPath,
} from "./navigation";
import {
  createDocsModel,
  findDocsPage,
  findOpenApiEndpoint,
  normaliseDocsPathname,
} from "./model";
import { IconProvider } from "./components/icons";
import { DocsLinkProvider } from "./components/docs-link";
import { HeaderNavigation } from "./components/header-navigation";
import { AiChat } from "./components/ai-chat";
import { DocumentationBreadcrumb as Breadcrumb } from "./theme/components/breadcrumb";
import { ChangelogPage } from "./theme/components/changelog/page";
import { DocumentationPage as DocsPage } from "./theme/components/documentation/page";
import { DocumentationTableOfContents as TableOfContents } from "./theme/components/documentation/toc";
import { OpenApiPage } from "./theme/components/openapi/page";
import { HeyoLayout as Layout } from "./theme/heyo/layout";
import { HeyoSearch, HeyoSearchTrigger } from "./theme/heyo/search";
import { HeyoSidebar as Sidebar } from "./theme/heyo/sidebar";
import { HeyoSidebarFooter as SidebarFooter } from "./theme/heyo/sidebar-footer";
import { HeyoNavigationTabs as Tabs } from "./theme/heyo/tabs";
import { HeyoTopNavigation as TopNavigation } from "./theme/heyo/top-navigation";
import { DocumentationScrollReset } from "./theme/components/documentation/scroll-reset";
import type { BreadcrumbProps, DocsAppProps, NavigationGroup } from "./types";

export type { DocsAppProps } from "./types";

function activeSectionLabel(
  navigation: NavigationGroup[],
  currentPath: string,
): string | undefined {
  return navigation
    .flatMap(
      (group) =>
        navigationSectionPathForPath(group.sections, currentPath) ?? [],
    )
    .at(-1)?.section;
}

type BreadcrumbItem = NonNullable<BreadcrumbProps["items"]>[number];

function breadcrumbItemsForPath(
  navigation: NavigationGroup[],
  currentPath: string,
  currentPageLabel: string | undefined,
): BreadcrumbItem[] {
  const group = navigation.find((candidate) =>
    navigationGroupContainsPath(candidate, currentPath),
  );
  const sections = group
    ? navigationSectionPathForPath(group.sections, currentPath)
    : undefined;

  if (!group) {
    return [{ label: currentPageLabel ?? "Documentation" }];
  }

  const groupHref = navigationPages(group.sections)[0]?.slug;
  const items: BreadcrumbItem[] = [
    {
      label: group.group,
      href: groupHref === currentPath ? undefined : groupHref,
    },
  ];

  for (const section of sections ?? []) {
    if (!section.section) continue;
    const sectionHref = navigationPages([section])[0]?.slug;
    items.push({
      label: section.section,
      href: sectionHref === currentPath ? undefined : sectionHref,
    });
  }

  if (currentPageLabel) {
    items.push({ label: currentPageLabel });
  }

  return items;
}

export function DocsApp({
  config,
  iconSet = {},
  isDark,
  onThemeToggle,
  currentOpenApiEndpoint,
  link,
  mdxComponents,
  openApiDocuments,
  openApiEndpoints,
  openApiRequestUrl,
  pages,
  pathname,
}: DocsAppProps) {
  return (
    <IconProvider icons={iconSet}>
      <DocsLinkProvider link={link}>
        <DocsAppContent
          config={config}
          currentOpenApiEndpoint={currentOpenApiEndpoint}
          isDark={isDark}
          onThemeToggle={onThemeToggle}
          mdxComponents={mdxComponents}
          openApiDocuments={openApiDocuments}
          openApiEndpoints={openApiEndpoints}
          openApiRequestUrl={openApiRequestUrl}
          pages={pages}
          pathname={pathname}
        />
      </DocsLinkProvider>
    </IconProvider>
  );
}

function DocsAppContent({
  config,
  isDark,
  onThemeToggle,
  currentOpenApiEndpoint,
  mdxComponents,
  openApiDocuments,
  openApiEndpoints,
  openApiRequestUrl,
  pages,
  pathname,
}: DocsAppProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const pageActions = config.ai
    ? {
        copyForLLM: config.ai.copyForLLM === "enabled",
        openIn: config.ai.openIn === "enabled",
        siteUrl: config.siteUrl,
      }
    : {
        copyForLLM: true,
        openIn: true,
        siteUrl: config.siteUrl,
      };
  const chatConfig = config.ai?.chat;
  const chat = chatConfig
    ? {
        variant: chatConfig.variant,
        icon: chatConfig.icon,
        text: chatConfig.text,
        name: chatConfig.name,
        placeholder: chatConfig.placeholder,
      }
    : undefined;
  const currentPath = normaliseDocsPathname(pathname);
  const model = createDocsModel(
    config,
    pages,
    openApiDocuments,
    openApiEndpoints,
  );
  const page = findDocsPage(model.pages, currentPath);
  const endpoint =
    currentOpenApiEndpoint?.slug === currentPath
      ? currentOpenApiEndpoint
      : findOpenApiEndpoint(model.endpoints, currentPath);
  const changelogGroup = page
    ? changelogGroupForPage(config.groups, page, model.pages)
    : undefined;
  const activePath = page?.slug ?? endpoint?.slug;
  const activeNavigation = activePath
    ? model.navigation.filter(
        (group) => group.src || navigationGroupContainsPath(group, activePath),
      )
    : model.navigation;
  const pageNavigation = activePath
    ? adjacentPages(activeNavigation, activePath)
    : {};
  const searchPages = [
    ...model.pages,
    ...model.endpoints.map((endpoint) => ({
      slug: endpoint.slug,
      title: endpoint.title,
      description:
        endpoint.description ??
        `${endpoint.method.toUpperCase()} ${endpoint.path}`,
      searchContent: [
        endpoint.method,
        endpoint.path,
        endpoint.operationId,
        ...endpoint.tags,
        ...endpoint.parameters.map((parameter) => parameter.name),
      ]
        .filter(Boolean)
        .join(" "),
    })),
  ];
  const tabs = <Tabs currentPath={currentPath} navigation={model.navigation} />;
  const breadcrumbItems = changelogGroup
    ? [{ label: changelogGroup.group }]
    : breadcrumbItemsForPath(
        model.navigation,
        currentPath,
        endpoint?.title ?? page?.title,
      );
  const breadcrumb = (
    <Breadcrumb
      items={breadcrumbItems}
      label={
        changelogGroup
          ? changelogGroup.group
          : endpoint
            ? "API Reference"
            : (activeSectionLabel(model.navigation, currentPath) ??
              "Documentation")
      }
    />
  );
  const sidebar = (
    <Sidebar
      currentPath={currentPath}
      footer={<SidebarFooter footer={config.footer} />}
      changelogUpdates={changelogGroup ? page?.changelogUpdates : undefined}
      navigation={activeNavigation}
      search={<HeyoSearchTrigger onClick={() => setSearchOpen(true)} />}
      tabs={tabs}
    />
  );
  const topNavigation = (
    <TopNavigation
      branding={config.branding}
      breadcrumb={breadcrumb}
      isDark={isDark}
      mobileNavigation={sidebar}
      navigation={<HeaderNavigation items={config.navigation ?? []} />}
      onThemeToggle={onThemeToggle}
    />
  );
  return (
    <>
      <Layout
        colors={config.colors}
        sidebar={sidebar}
        topNavigation={topNavigation}
      >
        <DocumentationScrollReset pathname={currentPath} />
        {!page && !endpoint ? (
          <article className="heyo-docs-article">
            <p className="heyo-docs-eyebrow">404</p>
            <h1>Page not found</h1>
            <p>The documentation page you requested does not exist.</p>
          </article>
        ) : endpoint ? (
          <OpenApiPage
            actions={pageActions}
            endpoint={endpoint}
            key={endpoint.slug}
            next={pageNavigation.next}
            openApiRequestUrl={openApiRequestUrl}
            previous={pageNavigation.previous}
          />
        ) : changelogGroup ? (
          <ChangelogPage
            actions={pageActions}
            group={changelogGroup}
            mdxComponents={mdxComponents}
            page={page!}
          />
        ) : (
          <DocsPage
            actions={pageActions}
            mdxComponents={mdxComponents}
            next={pageNavigation.next}
            page={page!}
            previous={pageNavigation.previous}
            tableOfContents={<TableOfContents items={page!.tableOfContents} />}
          />
        )}
      </Layout>
      <HeyoSearch
        pages={searchPages}
        open={searchOpen}
        onOpenChange={setSearchOpen}
      />
      {chat ? <AiChat chatConfig={chat} /> : null}
    </>
  );
}
