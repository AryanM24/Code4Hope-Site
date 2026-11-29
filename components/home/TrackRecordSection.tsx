// Every number here is already stated elsewhere on the site (events page,
// about page timeline, gallery). Keep it that way: no estimates.
const stats = [
  { value: "4", label: "hackathons since August 2024" },
  { value: "130+", label: "participants at ImpactX '24" },
  { value: "$25,000+", label: "in prizes at ImpactX '24" },
  { value: "125", label: "students at Divergent Teams x Code4Hope" },
];

// One tight row of figures. The events section further down lists the
// events themselves, so this strip only carries the numbers.
export function TrackRecordSection() {
  return (
    <section
      id="track-record"
      aria-labelledby="track-record-heading"
      className="w-full border-b border-hairline py-10 md:py-12"
    >
      <div className="container mx-auto px-4 md:px-6">
        <h2 id="track-record-heading" className="sr-only">
          Code4Hope in numbers
        </h2>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:gap-0">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col gap-1 lg:border-l lg:border-hairline lg:px-8 lg:first:border-l-0 lg:first:pl-0"
            >
              <dt className="order-2 text-sm leading-5 text-slate">{stat.label}</dt>
              <dd className="order-1 text-3xl font-semibold tabular-nums tracking-[-0.03em] text-ink md:text-4xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
