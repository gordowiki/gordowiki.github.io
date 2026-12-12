import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { WIP_NOTE } from "../siteConfig"

export default (() => {
  const WipNote: QuartzComponent = ({ displayClass }: QuartzComponentProps) => {
    if (!WIP_NOTE) return null
    return <div class={`wip-note ${displayClass ?? ""}`}>{WIP_NOTE}</div>
  }
  WipNote.css = `
.wip-note {
  margin: 0 0 0.75rem 0;
  padding: 0.45rem 0.8rem;
  border-left: 3px solid var(--gray);
  background: var(--highlight);
  color: var(--darkgray);
  font-size: 0.88rem;
}
`
  return WipNote
}) satisfies QuartzComponentConstructor
