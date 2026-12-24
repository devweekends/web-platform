const MESSAGE = [
  "قنطرة: زمالة فلسطينية للذكاء الاصطناعي في غزة. ستة أشهر مع مرشدين، و300 دولار شهريًا، ولابتوب لمن يحتاجه. للأعمار من 18 إلى 30.",
  "",
  "Qantara, the Palestinian AI Fellowship: six months with mentors, $300 a month and a laptop if you need one. For ages 18 to 30 in Gaza.",
  "",
  "https://www.devweekends.com/qantara",
].join("\n")

/** Opens WhatsApp with a ready message in Arabic and English, because that is where opportunities get passed on. */
export function WhatsAppShare({ children }: { children: string }) {
  return (
    <a className="mt-3 inline-flex min-h-11 items-center font-semibold underline underline-offset-4" href={`https://wa.me/?text=${encodeURIComponent(MESSAGE)}`} target="_blank" rel="noopener">
      {children}
    </a>
  )
}
