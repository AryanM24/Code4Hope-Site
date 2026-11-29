"use client"

interface NewsItem {
  id: number
  text: string
  link?: string
}

interface ScrollingNewsTickerProps {
  news: NewsItem[]
}

// A slow horizontal news strip. CSS-driven so it can pause on hover/focus and
// stop entirely (as a wrapped static row) under "reduce motion".
export default function ScrollingNewsTicker({ news }: ScrollingNewsTickerProps) {
  const renderItems = (copy: boolean) =>
    news.map((item) => (
      <li key={`${copy ? "copy-" : ""}${item.id}`} className="shrink-0 px-4 py-2 text-sm">
        {item.link ? (
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={copy ? -1 : undefined}
            className="font-medium text-ink underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink"
          >
            {item.text}
          </a>
        ) : (
          <span className="text-charcoal">{item.text}</span>
        )}
      </li>
    ))

  return (
    <div className="group w-full overflow-hidden border-y border-hairline bg-surface">
      <ul className="flex w-max animate-marquee whitespace-nowrap [--marquee-duration:30s] group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:whitespace-normal">
        {renderItems(false)}
        <li aria-hidden="true" className="contents motion-reduce:hidden">
          <ul className="contents">{renderItems(true)}</ul>
        </li>
      </ul>
    </div>
  )
}
