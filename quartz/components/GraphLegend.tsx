import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"

// colours match the tag families in scripts/graph.inline.ts
const families: [string, string][] = [
  ["--graph-sand", "AWS, serverless, DevOps"],
  ["--graph-slate", "Azure, containers"],
  ["--graph-mauve", "Infrastructure as code"],
  ["--graph-clay", "Security"],
  ["--graph-olive", "Networking, Git"],
  ["--graph-stone", "Data, observability"],
  ["--gray", "Other"],
  ["--graph-current", "This page"],
]

const GraphLegend: QuartzComponent = ({ displayClass }: QuartzComponentProps) => (
  <ul class={classNames(displayClass, "graph-legend")} aria-label="Graph colours">
    {families.map(([colour, label]) => (
      <li>
        <span style={`background: var(${colour})`}></span>
        {label}
      </li>
    ))}
  </ul>
)

GraphLegend.css = `
.graph-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem 1.1rem;
  margin: -0.75rem 0 1.5rem;
  padding: 0;
  list-style: none;
  font-family: var(--codeFont);
  font-size: 0.75rem;
  color: var(--gray);
}

.graph-legend > li {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  margin: 0;
}

.graph-legend span {
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 50%;
}
`

export default (() => GraphLegend) satisfies QuartzComponentConstructor
