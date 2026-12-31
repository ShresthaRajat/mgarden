import { Root } from "mdast"
import { QuartzTransformerPlugin } from "../types"
import { slugTag } from "../../util/path"

// same tag characters as the ObsidianFlavoredMarkdown tag syntax
const hashtag = /^#((?:[-_\p{L}\p{Emoji}\p{M}\d])+(?:\/[-_\p{L}\p{Emoji}\p{M}\d]+)*)$/u

/**
 * Notes that declare frontmatter tags often repeat them as a line of #hashtags at the top of
 * the body, which renders as a second row under the TagList. Drop that line and keep its tags
 * as data. Must run after FrontMatter and before ObsidianFlavoredMarkdown.
 */
export const LeadingTagLine: QuartzTransformerPlugin = () => ({
  name: "LeadingTagLine",
  markdownPlugins() {
    return [
      () => (tree: Root, file) => {
        const frontmatter = file.data.frontmatter
        if (!frontmatter?.tags?.length) return

        const index = tree.children.findIndex(
          (n) => n.type !== "yaml" && n.type !== ("toml" as any),
        )
        const paragraph = tree.children[index]
        if (paragraph?.type !== "paragraph") return
        const text = paragraph.children[0]
        if (text?.type !== "text") return

        const newline = text.value.indexOf("\n")
        // the first line has to end inside this text node, unless it is the whole paragraph
        if (newline === -1 && paragraph.children.length > 1) return

        const line = newline === -1 ? text.value : text.value.slice(0, newline)
        const tags = line
          .trim()
          .split(/\s+/)
          .map((word) => word.match(hashtag)?.[1])
        // purely numeric words such as #1 are not tags
        if (!tags.every((tag): tag is string => !!tag && !/^[\/\d]+$/.test(tag))) return

        frontmatter.tags = [...new Set([...frontmatter.tags, ...tags.map(slugTag)])]
        if (newline === -1) {
          tree.children.splice(index, 1)
        } else {
          text.value = text.value.slice(newline + 1)
        }
      },
    ]
  },
})
