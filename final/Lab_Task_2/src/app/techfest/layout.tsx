import Link from "next/link";

export default function TechFestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <nav className="flex flex-wrap justify-between items-center gap-3 bg-slate-900 text-white px-6 py-4">
        <Link href="/techfest" className="text-lg font-bold tracking-tight">
          AIUB Tech Fest 2026
        </Link>

        <div className="flex items-center gap-5 text-sm font-medium">
          <Link href="/techfest" className="hover:text-sky-400 transition-colors">
            Home
          </Link>
          <Link href="/techfest/events" className="hover:text-sky-400 transition-colors">
            Events
          </Link>
          <Link href="/techfest/register" className="hover:text-sky-400 transition-colors">
            Register
          </Link>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">{children}</main>
    </div>
  );
}
