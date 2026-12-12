import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { SUBSCRIBE_URL } from "../siteConfig"

export default (() => {
  const SubscribeBanner: QuartzComponent = ({ displayClass }: QuartzComponentProps) => {
    return (
      <div class={`subscribe-banner ${displayClass ?? ""}`}>
        <div class="subscribe-text">
          <strong>Get the full story, free to start.</strong> This wiki is the free companion to{" "}
          <em>Endurance Essentials</em> (Feel the Byrn) by Gordo Byrn.
        </div>
        <a class="subscribe-button" href={SUBSCRIBE_URL} target="_blank" rel="noopener">
          Subscribe to Endurance Essentials
        </a>
      </div>
    )
  }
  SubscribeBanner.css = `
.subscribe-banner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin: 0 0 1.25rem 0;
  padding: 0.9rem 1.1rem;
  border-radius: 8px;
  background: var(--secondary);
  color: #fff;
  font-size: 1rem;
}
.subscribe-banner .subscribe-text { flex: 1 1 18rem; }
.subscribe-banner a.subscribe-button {
  flex: 0 0 auto;
  background: #fff;
  color: var(--secondary);
  font-weight: 700;
  font-size: 1.1rem;
  padding: 0.65rem 1.3rem;
  border-radius: 6px;
  text-decoration: none;
  white-space: nowrap;
}
@media (max-width: 480px) {
  .subscribe-banner a.subscribe-button { white-space: normal; text-align: center; flex: 1 1 100%; }
}
.subscribe-banner a.subscribe-button:hover { background: #ffe9a8; color: #222; }
`
  return SubscribeBanner
}) satisfies QuartzComponentConstructor
