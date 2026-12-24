import Link from "next/link";
import { APPLICATIONS_OPEN, OPEN_NOW_HREF } from "../season";

/** Sits above the DSOC forms while applications are closed, and points to what is open. */
export default function ClosedNotice() {
  if (APPLICATIONS_OPEN) return null;
  return (
    <div role="note" className="mb-8 rounded-[18px] bg-[#0A0A0A] p-6 text-white">
      <p className="text-lg font-semibold">DSOC 2026 applications are closed.</p>
      <p className="mt-2 text-[15px] leading-[1.6] text-[#C7C7C7]">
        The next round opens next summer. Dev Weekends Mentorship is open now, with 500 free seats.
      </p>
      <Link href={OPEN_NOW_HREF} className="mt-3 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
        See the mentorship seats
      </Link>
    </div>
  );
}
