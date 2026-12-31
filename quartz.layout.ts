import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"

// the big sprawling graph that takes over the home page body —
// tuned for rendering the FULL graph (all 371 nodes), mirroring Quartz's
// globalGraph defaults rather than localGraph defaults. The big differences
// vs localGraph: enableRadial spreads nodes in concentric rings instead of
// clumping at center, and centerForce is lowered so the spread holds.
const HomeGraph = Component.Graph({
  localGraph: {
    drag: true,
    zoom: true,
    depth: -1, // show every node — the whole sprawl
    scale: 0.9, // label size
    fit: true, // zoom so that no node is cut off, on any screen width
    repelForce: 0.5,
    centerForce: 0.2, // weaker center pull → nodes don't clump
    linkDistance: 30,
    fontSize: 0.6,
    opacityScale: 1,
    removeTags: [],
    showTags: false, // hide #tag pseudo-nodes — only real notes
    focusOnHover: true,
    enableRadial: true, // radial force layout — much cleaner at scale
  },
})

const isIndex = (page: { fileData: { slug?: string } }) => page.fileData.slug === "index"
const isNotIndex = (page: { fileData: { slug?: string } }) => page.fileData.slug !== "index"

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [],
  footer: Component.Footer({
    links: {
      "shrestharajat.com": "https://shrestharajat.com",
      LinkedIn: "https://linkedin.com/in/shrestharajat",
      GitHub: "https://github.com/ShresthaRajat",
      Credly: "https://www.credly.com/users/shrestharajat",
    },
  }),
}

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: Component.Breadcrumbs(),
      condition: isNotIndex,
    }),
    Component.ArticleTitle(),
    Component.ConditionalRender({
      component: Component.ContentMeta(),
      condition: isNotIndex,
    }),
    Component.TagList(),
    // The home-page hero graph — shows on / only, takes over the page
    Component.ConditionalRender({
      component: HomeGraph,
      condition: isIndex,
    }),
    Component.ConditionalRender({
      component: Component.GraphLegend(),
      condition: isIndex,
    }),
  ],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
        { Component: Component.ReaderMode() },
      ],
    }),
    Component.Explorer(),
  ],
  right: [
    // hide the small sidebar graph + ToC + Backlinks on the home page —
    // the body graph is the centerpiece there
    Component.ConditionalRender({
      component: Component.Graph(),
      condition: isNotIndex,
    }),
    Component.ConditionalRender({
      component: Component.DesktopOnly(Component.TableOfContents()),
      condition: isNotIndex,
    }),
    Component.ConditionalRender({
      component: Component.Backlinks(),
      condition: isNotIndex,
    }),
  ],
}

// components for pages that display lists of pages  (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle(), Component.ContentMeta()],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
      ],
    }),
    Component.Explorer(),
  ],
  right: [],
}
