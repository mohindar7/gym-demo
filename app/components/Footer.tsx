import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest w-full py-section-gap border-t border-white/5 mt-auto">
      <div className="max-w-[1200px] mx-auto px-container-margin grid grid-cols-1 md:grid-cols-2 gap-stack-md items-center">
        <div>
          <h4 className="font-display text-2xl font-black text-on-surface uppercase tracking-tighter mb-4">
            ONYX ATHLETICS
          </h4>
          <p className="text-on-surface-variant font-body text-xs leading-relaxed max-w-sm">
            © {new Date().getFullYear()} ONYX ATHLETICS PERFORMANCE. ALL RIGHTS RESERVED. EXCELLENCE IS NOT AN ACT, BUT A HABIT.
          </p>
        </div>
        <div className="flex flex-wrap md:justify-end gap-x-8 gap-y-4 text-xs font-bold tracking-wider">
          <Link href="/memberships" className="text-on-surface-variant hover:text-primary transition-all duration-300 uppercase">
            PRIVACY POLICY
          </Link>
          <Link href="/memberships" className="text-on-surface-variant hover:text-primary transition-all duration-300 uppercase">
            TERMS OF SERVICE
          </Link>
          <Link href="/memberships" className="text-on-surface-variant hover:text-primary transition-all duration-300 uppercase">
            MEMBERSHIP RULES
          </Link>
        </div>
      </div>
    </footer>
  );
}
