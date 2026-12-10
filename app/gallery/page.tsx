import { GalleryBrowser } from "@/components/gallery/gallery-browser"
import { galleryImages } from "@/lib/data/gallery-data"
import { PageHeader } from "@/components/page-header"

export default function GalleryPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex-grow">
        <PageHeader
          title="Gallery"
          description="Photos from our hackathons and workshops, and from the community groups who ran sessions with us."
        />

        <GalleryBrowser images={galleryImages} />
      </div>
    </div>
  )
}
