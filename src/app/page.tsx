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
  {
    name: "Michael T.",
    rating: 5,
    text: "Daniel turned around my refinance appraisal in three days. Clear report, easy communication, and the value came in right where we needed it. Would use him again.",
  },
  {
    name: "Lisa P.",
    rating: 5,
    text: "Needed a date-of-death appraisal for an estate. Daniel was professional, responsive, and explained everything. The report was thorough and accepted without issues.",
  },
  {
    name: "Robert K.",
    rating: 5,
    text: "Hired Daniel for a pre-listing appraisal on a larger acreage property. He was knowledgeable about the area and the report helped us price it correctly. Fast and reliable.",
  },
  {
    name: "Jennifer S.",
    rating: 4,
    text: "Solid appraisal for a divorce case. A little slower than expected because of the complexity, but the final report was detailed and well-supported.",
  },
  {
    name: "David H.",
    rating: 5,
    text: "Used Daniel for an FHA appraisal. He knew the guidelines well and the process was smooth. Highly recommend for anyone needing a residential appraisal in the DFW area.",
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

          <div className="mt-5 border-t border-slate-100 pt-5 text-center sm:text-left">
            <h2 className="text-sm font-semibold tracking-tight">Contact</h2>
            <p className="mt-2 text-base text-slate-600">
              Phone:{" "}
              <a
                href="tel:+19728167656"
                className="font-medium text-teal-800 hover:text-teal-900"
              >
                972-816-7656
              </a>
            </p>
            <p className="mt-1 text-base text-slate-600">
              Email:{" "}
              <a
                href="mailto:daniel@rowanappraisals.com"
                className="font-medium text-teal-800 hover:text-teal-900"
              >
                daniel@rowanappraisals.com
              </a>
            </p>
          </div>
        </section>

        <section className="mt-8 sm:mt-10">
          <h2 className="text-lg font-semibold tracking-tight">About</h2>
          <div className="mt-3 space-y-4 text-base leading-7 text-slate-600">
            <p>
              Daniel Rowan is a third-generation Certified Residential Real Estate
              Appraiser and the founder of Daniel Rowan Appraisals. With 30 years
              of experience across North Texas, he appraises the full range of
              residential properties—from standard single-family homes to luxury,
              waterfront, rural, jumbo, and FHA assignments. Prior to launching
              his appraisal firm in 2023, Daniel served as a staff appraiser for
              CoreLogic and spent over a decade as a national review appraiser
              for several major lenders. He is known for quick, reliable
              turnarounds and serves lenders, attorneys, real estate
              professionals, and private clients throughout the DFW area.
            </p>
          </div>
        </section>

        <section className="mt-8 sm:mt-10">
          <h2 className="text-lg font-semibold tracking-tight">Service area</h2>
          <div className="mt-3 space-y-2 text-base leading-7 text-slate-600">
            <p>
              I mainly serve: Dallas, Tarrant, Ellis, Johnson, Rockwall and
              Kaufman Counties
            </p>
            <p>
              However, I will travel to do appraisals from Gainesville/Denison
              areas down to the Buffalo/Groesbeck and Waco areas,
              Greenville/Canton and Athens areas over to the Decatur/Weatherford
              and Granbury areas.
            </p>
          </div>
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

    </div>
  );
}
