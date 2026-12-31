import { BuildCtx } from "../util/ctx"
import { PerfTimer } from "../util/perf"
import { ProcessedContent } from "../plugins/vfile"
import { getAllSegmentPrefixes, simplifySlug, slugTag } from "../util/path"
import { visit } from "unist-util-visit"
import { Root } from "hast"

export function filterContent(ctx: BuildCtx, content: ProcessedContent[]): ProcessedContent[] {
  const { cfg, argv } = ctx
  const perf = new PerfTimer()
  const initialLength = content.length
  for (const plugin of cfg.plugins.filters) {
    const updatedContent = content.filter((item) => plugin.shouldPublish(ctx, item))

    if (argv.verbose) {
      const diff = content.filter((x) => !updatedContent.includes(x))
      for (const file of diff) {
        console.log(`[filter:${plugin.name}] ${file[1].data.slug}`)
      }
    }

    content = updatedContent
  }

  unlinkMissingPages(ctx, content)
  console.log(`Filtered out ${initialLength - content.length} files in ${perf.timeSince()}`)
  return content
}

// Links to pages that are not published (drafts, mostly) would 404, so turn them into plain text.
function unlinkMissingPages(ctx: BuildCtx, content: ProcessedContent[]) {
  const pages = new Set<string>(["/", "tags"])
  for (const [_tree, file] of content) {
    const slug = file.data.slug!
    for (const s of [slug, ...(file.data.aliases ?? [])]) pages.add(simplifySlug(s))
    // folder pages
    const segments = slug.split("/")
    for (let i = 1; i < segments.length; i++) pages.add(segments.slice(0, i).join("/") + "/")
    for (const tag of file.data.frontmatter?.tags ?? []) {
      for (const t of getAllSegmentPrefixes(slugTag(tag))) pages.add(`tags/${t}`)
    }
  }
  // attachments and other non-Markdown files are copied as they are
  for (const slug of ctx.allSlugs) {
    if (/\.[a-z0-9]+$/i.test(slug)) pages.add(slug)
  }

  for (const [tree, file] of content) {
    visit(tree as Root, "element", (node) => {
      const target = node.properties?.["data-slug"]
      if (node.tagName !== "a" || typeof target !== "string") return
      const simple = simplifySlug(target as typeof file.data.slug & string)
      if (pages.has(simple) || pages.has(simple.replace(/\/$/, "")) || pages.has(`${simple}/`))
        return
      if (ctx.argv.verbose) console.log(`[unlinked] ${file.data.slug} -> ${target}`)
      // no href, and not "internal", so popovers and the SPA router leave it alone
      delete node.properties.href
      node.properties.className = ["unpublished"]
    })
  }
}
