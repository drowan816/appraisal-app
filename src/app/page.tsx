import Image from "next/image";
import Link from "next/link";

const WORK_TYPES = [
  "Tax Measurement & Data Review",
  "Tax Protest Appraisal",
  "Estate",
  "Divorce",
  "Pre-Listing",
  "Attorney/Court",
];

const REVIEWS = [
  {
    name: "Sarah M.",
    rating: 5,
    text: "Professional, thorough, and easy to work with. The report was clear and delivered on time.",
  },
  {
    name: "James R.",
    rating: 5,
    text: "Helped us through a tax protest with solid data and a well-supported opinion of value.",
  },
  {
    name: "Emily K.",
    rating: 4,
    text: "Responsive communication and a fair, well-documented appraisal for our estate matter.",
  },
];

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={`h-5 w-5 ${filled ? "text-amber-400" : "text-slate-200"}`}
    >
      <path
        fill="currentColor"
        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
      />
    </svg>
  );
}

function StarRating({
  value,
  label,
}: {
  value: number;
  label?: string;
}) {
  return (
    <div className="flex items-center gap-1" aria-label={label ?? `${value} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} filled={i < value} />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-slate-50 text-slate-900">
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-start sm:text-left">
            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full bg-slate-200 ring-4 ring-slate-100 sm:h-32 sm:w-32">
              <Image
                src="/daniel-rowan.jpg"
                alt="Daniel Rowan"
                fill
                sizes="128px"
                className="object-cover object-[center_18%]"
                priority
              />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Daniel Rowan
              </h1>
              <p className="mt-1 text-base font-medium text-teal-800">
                Certified Residential Appraiser
              </p>
              <p className="mt-1 text-sm text-slate-500">License No. TX-1338250-CR</p>
              <div className="mt-3 flex flex-col items-center gap-1 sm:items-start">
                <StarRating value={5} label="5.0 out of 5 stars" />
                <p className="text-sm text-slate-500">5.0 · 12 reviews</p>
              </div>
            </div>
          </div>

          <Link
            href="/order"
            className="mt-6 flex w-full items-center justify-center rounded-xl bg-teal-700 px-6 py-4 text-lg font-semibold text-white shadow-sm transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            Order an Appraisal
          </Link>
        </section>

        <section className="mt-8 sm:mt-10">
          <h2 className="text-lg font-semibold tracking-tight">About</h2>
          <div className="mt-3 space-y-4 text-base leading-7 text-slate-600">
            <p>
              Daniel Rowan is a Certified Residential Real Estate Appraiser with
              30 years of hands-on experience in the North Texas real estate
              market. In 2023 he founded Daniel Rowan Appraisals and has operated
              his own firm since then, delivering residential appraisals to
              lenders and private clients across the DFW area. Over the course of
              his career he has completed more than 8,000 appraisals and is
              recognized for fast, reliable service—averaging a five-day turn
              time with a 99.98% on-time rate—along with consistently high
              quality standards. He also holds a real estate license and assists
              Mandy Rowan.
            </p>
            <p>
              Before launching his own appraisal firm, Daniel held staff
              appraiser roles at CoreLogic and Bank of America, where he handled
              a wide range of residential products including complex appraisals,
              Jumbo appraisals, and FHA appraisals. Daniel Rowan has always
              maintained a Tier 1 quality rating. Earlier in his career he spent
              more than a decade performing review appraisals for Countrywide,
              Landsafe, Bank of America and Citibank. Daniel has managed
              employees performing FHA appraisal reviews and property inspection
              reports for HUD homes in Texas.
            </p>
            <p>
              Through his appraisal firm Daniel combines high-volume production
              experience, a rigorous review background, and long-term focus on
              the North Texas market to deliver clear, well-supported appraisals
              for lenders, real estate professionals, attorneys and private
              clients.
            </p>
          </div>
        </section>

        <section className="mt-8 sm:mt-10">
          <h2 className="text-lg font-semibold tracking-tight">Counties served</h2>
          <p className="mt-3 text-base text-slate-600">Ellis County, Texas</p>
        </section>

        <section className="mt-8 sm:mt-10">
          <h2 className="text-lg font-semibold tracking-tight">Work types</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {WORK_TYPES.map((type) => (
              <li
                key={type}
                className="rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1.5 text-sm font-medium text-teal-900"
              >
                {type}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8 sm:mt-10">
          <h2 className="text-lg font-semibold tracking-tight">Reviews</h2>
          <ul className="mt-4 space-y-4">
            {REVIEWS.map((review) => (
              <li
                key={review.name}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium">{review.name}</p>
                  <StarRating value={review.rating} />
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">{review.text}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="border-t border-slate-200 px-4 py-6 text-center text-sm text-slate-500">
        Serving Ellis County, Texas
      </footer>
    </div>
  );
}
