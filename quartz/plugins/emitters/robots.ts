import { FullSlug } from "../../util/path"
import { QuartzEmitterPlugin } from "../types"
import { write } from "./helpers"

// robots.txt has to sit at the site root; the Static emitter only copies into /static
export const RobotsTxt: QuartzEmitterPlugin = () => ({
  name: "RobotsTxt",
  async *emit(ctx) {
    const { baseUrl } = ctx.cfg.configuration
    const sitemap = baseUrl ? `Sitemap: https://${baseUrl}/sitemap.xml\n` : ""
    yield write({
      ctx,
      slug: "robots" as FullSlug,
      ext: ".txt",
      content: `User-agent: *\nAllow: /\n${sitemap}`,
    })
  },
  async *partialEmit() {},
})
