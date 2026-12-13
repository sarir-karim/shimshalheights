import type { Metadata } from "next";
import { Backpack, MapPin, Tent } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { ButtonLink } from "@/components/ui/Button";
import { SmartImage } from "@/components/ui/SmartImage";
import { campingContent, getCampingImage } from "@/config/camping";
import { getHomepage } from "@/services/dataService";

export const metadata: Metadata = {
  title: "Camping",
  description: "Plan a stay at the Shimshal Heights campsite in Shimshal Valley. Ask about camping options, rates and directions.",
  alternates: { canonical: "/camping" },
};

export default async function CampingPage() {
  const { Camping: saved = {} } = await getHomepage();
  const content = { ...campingContent, ...saved };
  const heroImage = getCampingImage(saved, "heroImage");
  const campingImage = getCampingImage(saved, "campingImage");
  const planningDetails = [
    { id: "options", icon: Tent, title: content.optionsTitle, description: content.optionsDescription },
    { id: "facilities", icon: Backpack, title: content.facilitiesTitle, description: content.facilitiesDescription },
    { id: "access", icon: MapPin, title: content.accessTitle, description: content.accessDescription },
  ];
  return (
    <>
      <section className="relative isolate mt-[4.5rem] flex min-h-[32rem] items-end bg-forest-dark py-16 sm:py-24">
        <SmartImage image={heroImage} sizes="100vw" priority wrapperClassName="!absolute inset-0 -z-20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-dark via-forest-dark/75 to-forest-dark/20" />
        <div className="container-page">
          <h1 className="max-w-3xl text-5xl !text-stone sm:text-6xl lg:text-7xl">{content.heroTitle}</h1>
          <p className="mt-5 max-w-lg text-lg text-stone">{content.heroDescription}</p>
          <ButtonLink href="#camping-enquiry" variant="light" className="mt-8">{content.enquiryButton}</ButtonLink>
          {heroImage.illustrative && <p className="mt-4 text-sm text-stone/85">Illustrative image</p>}
        </div>
      </section>

      <section className="section" aria-labelledby="camping-details">
        <div className="container-page">
          <h2 id="camping-details" className="text-3xl sm:text-4xl">{content.planningTitle}</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {planningDetails.map(({ id, icon: Icon, title, description }) => (
              <article key={id} className="rounded-xl2 border border-stone-line bg-white p-6 sm:p-8">
                <Icon className="h-7 w-7 text-forest" aria-hidden />
                <h3 className="mt-5 text-2xl">{title}</h3>
                <p className="mt-3 text-slate-soft">{description}</p>
              </article>
            ))}
          </div>
          <figure className="mt-8">
            <SmartImage image={campingImage} sizes="(min-width: 1280px) 1200px, 100vw" wrapperClassName="aspect-[16/9] rounded-xl2 sm:aspect-[21/9]" />
            {campingImage.illustrative && <figcaption className="mt-2 text-sm text-slate-muted">Illustrative image</figcaption>}
          </figure>
        </div>
      </section>

      <section id="camping-enquiry" className="section scroll-mt-[4.5rem] bg-stone-deep" aria-labelledby="camping-enquiry-title">
        <div className="container-page grid items-start gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 id="camping-enquiry-title" className="text-3xl sm:text-4xl">{content.enquiryTitle}</h2>
            <p className="mt-4 max-w-md text-slate-soft">{content.enquiryDescription}</p>
          </div>
          <ContactForm fixedSubject="Camping enquiry" messageHint="Arrival and departure dates, group size and any questions" />
        </div>
      </section>
    </>
  );
}
