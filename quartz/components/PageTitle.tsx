import { pathToRoot } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"
import { i18n } from "../i18n"

const PageTitle: QuartzComponent = ({ fileData, cfg, displayClass }: QuartzComponentProps) => {
  const title = cfg?.pageTitle ?? i18n(cfg.locale).propertyDefaults.title
  const baseDir = pathToRoot(fileData.slug!)
  return (
    <h2 class={classNames(displayClass, "page-title")}>
      <a href={baseDir}>{title}</a>
    </h2>
  )
}

PageTitle.css = `
.page-title {
  font-size: 1.75rem;
  margin: 0;
  font-family: var(--titleFont);
  white-space: nowrap;
}
.page-title a {
  white-space: nowrap;
}
@media (max-width: 480px) {
  .page-title {
    flex-shrink: 0;
    font-size: clamp(1.2rem, 6vw, 1.5rem);
    letter-spacing: -0.01em;
  }
  /* icon-only search button on narrow screens so the title fits on one line */
  .sidebar.left .search > .search-button > p {
    display: none;
  }
}
`

export default (() => PageTitle) satisfies QuartzComponentConstructor
