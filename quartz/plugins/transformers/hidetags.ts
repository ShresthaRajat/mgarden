import { Root } from "hast"
import { visit, SKIP } from "unist-util-visit"
import { toString } from "hast-util-to-string"
import { QuartzTransformerPlugin } from "../types"
import { slugTag } from "../../util/path"

interface Options {
  tags: string[]
}

/**
 * Keeps bookkeeping tags in the notes but out of the published site: no tag pill, tag page,
 * graph node or search entry. Must run after ObsidianFlavoredMarkdown, which adds inline
 * #hashtags to the frontmatter tags.
 */
export const HideTags: QuartzTransformerPlugin<Options> = (opts) => {
  const hidden = new Set((opts?.tags ?? []).map(slugTag))
  return {
    name: "HideTags",
    markdownPlugins() {
      return [
        () => (_tree, file) => {
          const frontmatter = file.data.frontmatter
          if (frontmatter?.tags) {
            frontmatter.tags = frontmatter.tags.filter((tag) => !hidden.has(slugTag(tag)))
          }
        },
      ]
    },
    htmlPlugins() {
      return [
        () => (tree: Root) => {
          // inline #hashtags in the body
          visit(tree, "element", (node, index, parent) => {
            const classes = node.properties?.className
            if (!Array.isArray(classes) || !classes.includes("tag-link")) return
            if (parent && index !== undefined && hidden.has(slugTag(toString(node)))) {
              parent.children.splice(index, 1)
              return [SKIP, index]
            }
          })
        },
      ]
    },
  }
}
