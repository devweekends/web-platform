import { QantaraView } from "@/components/qantara/view"
import { withSocial } from "@/lib/seo"

export const metadata = withSocial({
  alternates: { canonical: "/qantara/ar", languages: { en: "/qantara", ar: "/qantara/ar", "x-default": "/qantara" } },
  title: "قنطرة: زمالة فلسطينية للذكاء الاصطناعي",
  description:
    "قنطرة زمالة ممولة بالكامل مدتها ستة أشهر في الذكاء الاصطناعي لثلاثين مهندسًا ومهندسة من الشباب في غزة، تديرها إمباكت أس مع شركائها. 300 دولار شهريًا، وحاسوب محمول لمن يحتاجه، ومساحة عمل فيها كهرباء وإنترنت، مع مرشدين من ديف ويكندز.",
  openGraph: { locale: "ar_PS" },
})

export default function QantaraArabicPage() {
  return <QantaraView lang="ar" />
}
