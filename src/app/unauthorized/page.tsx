import Link from "next/link";
import { ArrowLeft, LockKeyhole, ShieldAlert } from "lucide-react";

export default function UnauthorizedPage() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-gray-50 px-4 py-16 dark:bg-[#0F172A]">
      <div className="w-full max-w-xl rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-lg sm:p-12 dark:border-gray-700 dark:bg-slate-900">
        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-red-100 dark:bg-red-500/10">
          <LockKeyhole className="h-12 w-12 text-red-600 dark:text-red-400" />
        </div>

        <div className="mb-3 flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider text-red-600 dark:text-red-400">
          <ShieldAlert className="h-4 w-4" />
          Access Denied
        </div>

        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white">
          403 - Unauthorized
        </h1>

        <p className="mx-auto mt-5 max-w-md leading-7 text-gray-600 dark:text-gray-400">
          Sorry! You do not have permission to access this page. Please log in
          with an account that has the required access.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <Link
            href="/login"
            className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-100 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-slate-800"
          >
            Login
          </Link>
        </div>
      </div>
    </main>
  );
}