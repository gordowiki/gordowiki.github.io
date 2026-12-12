import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import {
  SUBSCRIBE_URL,
  KOFI_URL,
  FEEDBACK_EMAIL,
  FEEDBACK_TAG,
  ARCHIVE_URL,
} from "../siteConfig"

export default (() => {
  const SupportBlock: QuartzComponent = ({ fileData, displayClass }: QuartzComponentProps) => {
    const slug = fileData.slug ?? ""
    const subject = encodeURIComponent(`${FEEDBACK_TAG} ${slug}`)
    const mailto = `mailto:${FEEDBACK_EMAIL}?subject=${subject}`
    return (
      <div class={`support-block ${displayClass ?? ""}`}>
        <div class="support-row">
          <a class="support-subscribe" href={SUBSCRIBE_URL} target="_blank" rel="noopener">
            Subscribe to Feel the Byrn (Endurance Essentials)
          </a>
          {KOFI_URL !== "" ? (
            <a class="support-kofi" href={KOFI_URL} target="_blank" rel="noopener">
              Tip jar (Ko-fi)
            </a>
          ) : (
            <span class="support-kofi placeholder">Tip jar (Ko-fi): link coming soon [placeholder]</span>
          )}
        </div>
        <p>
          Spot a mistake, or have a question or a topic you want covered?{" "}
          <a href={mailto}>Email feedback about this page</a> (the subject line is pre-filled with{" "}
          {FEEDBACK_TAG}). Paid posts linked from this wiki show a free preview on{" "}
          <a href={ARCHIVE_URL}>Endurance Essentials</a>; the subscription unlocks the rest.
        </p>
        <p class="support-note">
          Educational content from an athlete and coach, not medical advice. Where something is an
          estimate made by an AI agent, or a machine translation, the page says so. See{" "}
          <a href="/about-this-wiki">About this wiki</a>.
        </p>
      </div>
    )
  }
  SupportBlock.css = `
.support-block {
  margin: 2rem 0 0 0;
  padding: 1rem 1.1rem;
  border: 1px solid var(--lightgray);
  border-radius: 8px;
  font-size: 0.92rem;
}
.support-block .support-row { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 0.75rem; }
.support-block a.support-subscribe {
  background: var(--secondary); color: #fff; font-weight: 700; padding: 0.55rem 1.1rem;
  border-radius: 6px; text-decoration: none;
}
.support-block a.support-kofi {
  background: #ff5e5b; color: #fff; font-weight: 700; padding: 0.55rem 1.1rem;
  border-radius: 6px; text-decoration: none;
}
.support-block span.placeholder {
  background: transparent; color: var(--gray); border: 1px dashed var(--gray);
  padding: 0.5rem 1rem; border-radius: 6px;
}
.support-block .support-note { color: var(--darkgray); margin-bottom: 0; }
`
  return SupportBlock
}) satisfies QuartzComponentConstructor
