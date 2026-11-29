import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const PACKET_URL = "https://docs.code4hope.net/img/sponsorship_prospectus.pdf";

export function BecomeSponsorSection() {
  return (
    <section
      aria-labelledby="become-sponsor-heading"
      className="mx-auto w-full max-w-2xl py-16 text-center md:py-24"
    >
      <p className="eyebrow">Sponsorship</p>
      <h2 id="become-sponsor-heading" className="section-heading mt-3">
        How to become a sponsor
      </h2>
      <p className="section-copy mx-auto mt-4 max-w-xl">
        The sponsorship packet for the 2024–2025 season has the details. Questions can go to{" "}
        <a href="mailto:events@code4hope.net" className="font-medium text-ink underline underline-offset-4">
          events@code4hope.net
        </a>
        .
      </p>
      <Button asChild size="lg" className="mt-8">
        <a href={PACKET_URL} target="_blank" rel="noopener noreferrer">
          Open the sponsorship packet (PDF)
          <ArrowUpRight aria-hidden="true" />
        </a>
      </Button>
    </section>
  );
}
