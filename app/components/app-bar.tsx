import Link from "next/link";
import { Activity, ArrowUpRight } from "lucide-react";

export default function AppBar() {
  return (
    <header className="relative z-50 px-5 pt-4 sm:px-8 sm:pt-5">
      <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between rounded-xl border border-[#D5E2D8] bg-[#EDF3EE]/90 px-4 backdrop-blur-md dark:border-[#294237] dark:bg-[#14231D]/80 sm:px-6">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#102F2A] text-white dark:bg-[#287C61]">
            <Activity size={18} strokeWidth={1.8} />
          </div>

          <div>
            <span className="text-[21px] font-bold leading-none tracking-[-0.06em] text-[#102F2A] dark:text-[#EDF5EF]">
              IMPEX<span className="text-[#49A887]">.</span>
            </span>
            <p className="mt-1 text-[8px] font-medium tracking-[0.16em] text-[#819087] dark:text-[#91A69A]">
              HEALTHCARE MANAGEMENT
            </p>
          </div>
        </Link>

        {/* Sign in */}
        <Link
          href="/login"
          className="group inline-flex items-center gap-1.5 rounded-full border border-[#DCE7DE] px-3.5 py-1.5 text-[13px] font-medium text-[#176B55] transition-colors hover:border-[#176B55] hover:bg-[#176B55] hover:text-white dark:border-[#355747] dark:text-[#78C5A3] dark:hover:border-[#287C61] dark:hover:bg-[#287C61] dark:hover:text-white"
        >
          Sign in
          <ArrowUpRight
            size={14}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </nav>
    </header>
  );
}
