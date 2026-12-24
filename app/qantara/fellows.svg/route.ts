import { FELLOWS_SVG } from "@/components/qantara/art/fellows"

export const dynamic = "force-static"

/** The fellows as a picture file, for the homepage, so their drawing is not part of that page's HTML */
export function GET() {
  return new Response(FELLOWS_SVG, {
    headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=86400" },
  })
}
