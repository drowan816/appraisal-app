import Link from "next/link";

export default function OrderPage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-slate-50 px-4 py-16 text-slate-900">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-semibold tracking-tight">
          Order form coming soon
        </h1>
        <p className="mt-3 text-slate-600">
          Online ordering is not available yet. Check back shortly.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex w-full items-center justify-center rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50"
        >
          Back to profile
        </Link>
      </div>
    </div>
  );
}
