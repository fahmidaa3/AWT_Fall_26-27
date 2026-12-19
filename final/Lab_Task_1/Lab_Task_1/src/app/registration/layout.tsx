import Link from "next/link";

export default function RegistrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white text-black">
      <nav className="border-b border-black px-6 py-4 flex items-center justify-between">
        <span className="font-bold text-lg">AIUB Course Registration</span>
        <div className="flex gap-5 text-sm">
          <Link href="/registration" className="underline">
            Home
          </Link>
          <Link href="/registration/courses" className="underline">
            Courses
          </Link>
          <Link href="/registration/courses/CSC-2106" className="underline">
            Course Detail
          </Link>
          <Link href="/registration/register" className="underline">
            Register
          </Link>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-6">{children}</main>
    </div>
  );
}