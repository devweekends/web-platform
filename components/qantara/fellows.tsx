import { FELLOWS_SVG } from "./art/fellows"

/** The four fellows, drawn inline so CSS can move their heads and hands. Rendered on the server, it adds no JavaScript. */
export function Fellows() {
  return <div className="qw-fellows" aria-hidden="true" dir="ltr" dangerouslySetInnerHTML={{ __html: FELLOWS_SVG }} />
}
