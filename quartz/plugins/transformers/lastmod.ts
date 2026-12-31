import fs from "fs"
import { Repository } from "@napi-rs/simple-git"
import { QuartzTransformerPlugin } from "../types"
import path from "path"
import { styleText } from "util"
import { execFileSync } from "child_process"

export interface Options {
  priority: ("frontmatter" | "git" | "filesystem")[]
}

const defaultOptions: Options = {
  priority: ["frontmatter", "git", "filesystem"],
}

// YYYY-MM-DD
const iso8601DateOnlyRegex = /^\d{4}-\d{2}-\d{2}$/

function coerceDate(fp: string, d: any): Date {
  // check ISO8601 date-only format
  // we treat this one as local midnight as the normal
  // js date ctor treats YYYY-MM-DD as UTC midnight
  if (typeof d === "string" && iso8601DateOnlyRegex.test(d)) {
    d = `${d}T00:00:00`
  }

  const dt = new Date(d)
  const invalidDate = isNaN(dt.getTime()) || dt.getTime() === 0
  if (invalidDate && d !== undefined) {
    console.log(
      styleText(
        "yellow",
        `\nWarning: found invalid date "${d}" in \`${fp}\`. Supported formats: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date#date_time_string_format`,
      ),
    )
  }

  return invalidDate ? new Date() : dt
}

// Obsidian Linter writes e.g. "Monday, July 10th 2023, 12:40:08 am"; keep the day only
function linterDate(d: unknown) {
  if (typeof d !== "string") return d as MaybeDate
  const match = d.match(/([A-Z][a-z]+) (\d{1,2})(?:st|nd|rd|th) (\d{4})/)
  return match ? `${match[1]} ${match[2]}, ${match[3]}` : d
}

// The date of the commit that first added each file, following renames. Needs full history.
function gitCreationDates(workdir: string): Map<string, string> {
  const created = new Map<string, string>()
  const log = execFileSync(
    "git",
    ["-c", "core.quotePath=false", "log", "--reverse", "-M", "--name-status", "--format=@%aI"],
    { cwd: workdir, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
  )

  let date = ""
  for (const line of log.split("\n")) {
    if (line.startsWith("@")) {
      date = line.slice(1)
      continue
    }

    const [status, from, to] = line.split("\t")
    if (status.startsWith("R")) {
      created.set(to, created.get(from) ?? date)
    } else if (status === "A" && !created.has(from)) {
      created.set(from, date)
    }
  }

  return created
}

type MaybeDate = undefined | string | number
export const CreatedModifiedDate: QuartzTransformerPlugin<Partial<Options>> = (userOpts) => {
  const opts = { ...defaultOptions, ...userOpts }
  return {
    name: "CreatedModifiedDate",
    markdownPlugins(ctx) {
      return [
        () => {
          let repo: Repository | undefined = undefined
          let repositoryWorkdir: string
          let createdInGit = new Map<string, string>()
          if (opts.priority.includes("git")) {
            try {
              repo = Repository.discover(ctx.argv.directory)
              repositoryWorkdir = repo.workdir() ?? ctx.argv.directory
              createdInGit = gitCreationDates(repositoryWorkdir)
            } catch (e) {
              console.log(
                styleText(
                  "yellow",
                  `\nWarning: couldn't find git repository for ${ctx.argv.directory}`,
                ),
              )
            }
          }

          return async (_tree, file) => {
            let created: MaybeDate = undefined
            let modified: MaybeDate = undefined
            let published: MaybeDate = undefined

            const fp = file.data.relativePath!
            const fullFp = file.data.filePath!
            for (const source of opts.priority) {
              if (source === "filesystem") {
                const st = await fs.promises.stat(fullFp)
                created ||= st.birthtimeMs
                modified ||= st.mtimeMs
              } else if (source === "frontmatter" && file.data.frontmatter) {
                const { frontmatter } = file.data
                created ||= linterDate(
                  frontmatter.created ?? frontmatter.date ?? frontmatter["date created"],
                )
                modified ||= file.data.frontmatter.modified as MaybeDate
                published ||= file.data.frontmatter.published as MaybeDate
              } else if (source === "git" && repo) {
                try {
                  const relativePath = path.relative(repositoryWorkdir, fullFp)
                  created ||= createdInGit.get(relativePath)
                  modified ||= await repo.getFileLatestModifiedDateAsync(relativePath)
                } catch {
                  console.log(
                    styleText(
                      "yellow",
                      `\nWarning: ${file.data.filePath!} isn't yet tracked by git, dates will be inaccurate`,
                    ),
                  )
                }
              }
            }

            file.data.dates = {
              created: coerceDate(fp, created),
              modified: coerceDate(fp, modified),
              published: coerceDate(fp, published),
            }
          }
        },
      ]
    },
  }
}

declare module "vfile" {
  interface DataMap {
    dates: {
      created: Date
      modified: Date
      published: Date
    }
  }
}
