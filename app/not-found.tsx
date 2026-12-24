import type { Metadata } from "next"

import { Button, PageHero } from "@/components/site/page-kit"

export const metadata: Metadata = { title: "Page not found" }

export default function NotFound() {
  return (
    <PageHero
      title="We can't find that page."
      intro="The address may have changed, or the page may be gone. These will get you back on track."
      actions={
        <>
          <Button href="/">Go to the homepage</Button>
          <Button href="/#get-involved" variant="secondary">
            See our programs
          </Button>
          <Button href="/links" variant="secondary">
            Find a community
          </Button>
          <Button href="/blog" variant="secondary">
            Read the blog
          </Button>
        </>
      }
    />
  )
}
