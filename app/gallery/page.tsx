import { GalleryBrowser } from "@/components/gallery/gallery-browser"
import { galleryImages } from "@/lib/data/gallery-data"

export default function GalleryPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-grow">
        {/* Page header */}
        <section className="pb-12 pt-20 md:pb-16 md:pt-24">
          <div className="container mx-auto max-w-3xl px-4 text-center">
            <h1 className="mb-6 text-5xl font-semibold leading-[1.1] tracking-[-0.05em] text-ink md:text-6xl lg:text-[80px]">
              Gallery
            </h1>
            <p className="text-lg text-slate">
              Photos from our hackathons and workshops, and from the community groups who ran sessions with us.
            </p>
          </div>
        </section>

        <GalleryBrowser images={galleryImages} />
      </main>
    </div>
  )
}
