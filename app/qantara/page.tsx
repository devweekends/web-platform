import { QantaraView } from "@/components/qantara/view"
import { withSocial } from "@/lib/seo"

export const metadata = withSocial({
  alternates: { canonical: "/qantara", languages: { en: "/qantara", ar: "/qantara/ar", "x-default": "/qantara" } },
  title: "Qantara: The Palestinian AI Fellowship",
  description:
    "Qantara is a fully funded, six-month AI fellowship for 30 young engineers in Gaza, run by EmpactUs with partners. $0 cost, $300 a month, a laptop if needed and a workspace with power and internet. Dev Weekends mentors the fellows.",
})

export default function QantaraPage() {
  return <QantaraView lang="en" />
}
