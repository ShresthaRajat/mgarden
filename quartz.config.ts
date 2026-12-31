import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    // non-breaking spaces, so a narrow screen wraps only after the dash
    pageTitle: "Rajat\u00a0Shrestha\u00a0— Notes",
    pageTitleSuffix: " — Rajat Shrestha",
    enableSPA: true,
    enablePopovers: true,
    analytics: null,
    locale: "en-US",
    baseUrl: "blog.shrestharajat.com",
    ignorePatterns: ["private", "templates", ".obsidian", "TODO.md"],
    // when the note was written; bulk edits change every "modified" date
    defaultDateType: "created",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        // the portfolio's stack; Helvetica is put ahead of Inter Tight in custom.scss
        header: "Inter Tight",
        body: "Inter Tight",
        code: "IBM Plex Mono",
      },
      // Tokens shared with https://shrestharajat.com: near-black, warm white, one deep red.
      colors: {
        lightMode: {
          light: "#faf8f6",
          lightgray: "#e3ddd9",
          gray: "#6b6461",
          darkgray: "#332e2d",
          dark: "#141111",
          secondary: "#8e1522",
          tertiary: "#b3202e",
          highlight: "rgba(142, 21, 34, 0.07)",
          textHighlight: "#b3202e33",
        },
        darkMode: {
          light: "#070606",
          lightgray: "#2e2828",
          gray: "#9b938f",
          darkgray: "#ddd6d1",
          dark: "#f3eeea",
          // the portfolio's small-red-text tint: deep red itself is unreadable on black
          secondary: "#c98b8f",
          tertiary: "#e0646e",
          highlight: "rgba(142, 21, 34, 0.22)",
          textHighlight: "#8e152288",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      // before OFM turns the hashtags into links
      Plugin.LeadingTagLine(),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      // bookkeeping tag: stays in the notes, never shown on the site
      Plugin.HideTags({ tags: ["claude-curated"] }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.RobotsTxt(),
      Plugin.NotFoundPage(),
      // Comment out CustomOgImages to speed up build time
      Plugin.CustomOgImages(),
    ],
  },
}

export default config
