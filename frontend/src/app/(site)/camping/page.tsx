import type { Metadata } from "next";
import { Backpack, MapPin, Tent } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { ButtonLink } from "@/components/ui/Button";
import { SmartImage } from "@/components/ui/SmartImage";
import { campingImage } from "@/config/camping";

export const metadata: Metadata = {
  title: "Camping",
  description: "Plan a stay at the Shimshal Heights campsite in Shimshal Valley. Ask about camping options, rates and directions.",
  alternates: { canonical: "/camping" },
};

const planningDetails = [
  {
    icon: Tent,
    title: "Camping options",
    description: "Share your dates and group size so we can confirm availability, rates and whether you’ll need to bring a tent.",
  },
  {
    icon: Backpack,
    title: "Facilities and gear",
    description: "Ask about bedding, toilets, drinking water, meals and what to pack for your dates.",
  },
  {
    icon: MapPin,
    title: "Getting to the campsite",
    description: "The campsite is separate from the hotel. Ask us for the campsite pin, parking details and directions before you travel.",
  },
];

export default function CampingPage() {
  return (
    <>
      <section className="relative isolate mt-[4.5rem] flex min-h-[32rem] items-end bg-forest-dark py-16 sm:py-24">
        <SmartImage image={campingImage} sizes="100vw" priority wrapperClassName="!absolute inset-0 -z-20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-dark via-forest-dark/75 to-forest-dark/20" />
        <div className="container-page">
          <h1 className="max-w-3xl text-5xl !text-stone sm:text-6xl lg:text-7xl">Camping in Shimshal Valley</h1>
          <p className="mt-5 max-w-lg text-lg text-stone">Spend a night outdoors at the Shimshal Heights campsite in Upper Hunza.</p>
          <ButtonLink href="#camping-enquiry" variant="light" className="mt-8">Enquire About Camping</ButtonLink>
        </div>
      </section>

      <section className="section" aria-labelledby="camping-details">
        <div className="container-page">
          <h2 id="camping-details" className="text-3xl sm:text-4xl">Plan your camping stay</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {planningDetails.map(({ icon: Icon, title, description }) => (
              <article key={title} className="rounded-xl2 border border-stone-line bg-white p-6 sm:p-8">
                <Icon className="h-7 w-7 text-forest" aria-hidden />
                <h3 className="mt-5 text-2xl">{title}</h3>
                <p className="mt-3 text-slate-soft">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="camping-enquiry" className="section scroll-mt-[4.5rem] bg-stone-deep" aria-labelledby="camping-enquiry-title">
        <div className="container-page grid items-start gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 id="camping-enquiry-title" className="text-3xl sm:text-4xl">Enquire about camping</h2>
            <p className="mt-4 max-w-md text-slate-soft">Tell us when you’d like to visit, how many people are coming and any questions you have. Our team will reply by email with availability and next steps.</p>
          </div>
          <ContactForm fixedSubject="Camping enquiry" messageHint="Arrival and departure dates, group size and any questions" />
        </div>
      </section>
    </>
  );
}
