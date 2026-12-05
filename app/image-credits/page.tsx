import Image from "next/image"
import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { imageCredits } from "@/data/image-credits"

export const metadata: Metadata = {
  title: "Image Credits | Sofia Taj Tours",
  description: "Credits and licences for third-party photographs used on the Sofia Taj Tours website.",
  alternates: { canonical: "https://www.sofiatajtours.com/image-credits" },
  robots: { index: false, follow: true },
}

export default function ImageCreditsPage() {
  return (
    <>
      <Header />
      <main className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Image Credits</h1>
          <p className="text-muted-foreground mb-10 max-w-3xl">
            Some photographs on our tour pages come from Wikimedia Commons and are used under the licences listed
            below. We thank the photographers for sharing their work. Images may have been resized.
          </p>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {imageCredits.map((c) => (
              <li key={c.src} className="flex gap-4 bg-card border border-border/60 rounded-lg p-3">
                <div className="relative w-28 h-20 shrink-0 rounded overflow-hidden bg-muted">
                  <Image src={c.src} alt={c.caption} fill sizes="112px" className="object-cover" />
                </div>
                <div className="text-sm min-w-0">
                  <p className="font-semibold text-foreground">{c.caption}</p>
                  <p className="text-muted-foreground break-words">Photo: {c.author}</p>
                  <p className="text-muted-foreground">
                    <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer license" className="text-primary hover:underline">
                      {c.license}
                    </a>
                    {" · "}
                    <a href={c.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                      Source
                    </a>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  )
}
