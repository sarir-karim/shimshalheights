export const campingContent = {
  heroTitle: "Camping in Shimshal Valley",
  heroDescription: "Spend a night outdoors at the Shimshal Heights campsite in Upper Hunza.",
  enquiryButton: "Enquire About Camping",
  planningTitle: "Plan your camping stay",
  optionsTitle: "Camping options",
  optionsDescription: "Share your dates and group size so we can confirm availability, rates and whether you’ll need to bring a tent.",
  facilitiesTitle: "Facilities and gear",
  facilitiesDescription: "Ask about bedding, toilets, drinking water, meals and what to pack for your dates.",
  accessTitle: "Getting to the campsite",
  accessDescription: "The campsite is separate from the hotel. Ask us for the campsite pin, parking details and directions before you travel.",
  enquiryTitle: "Enquire about camping",
  enquiryDescription: "Tell us when you’d like to visit, how many people are coming and any questions you have. Our team will reply by email with availability and next steps.",
};

export const campingImageFields = ["heroImage", "campingImage"] as const;

const defaultImages = {
  heroImage: { url: "/images/camping/karakoram-camp.webp", alt: "Illustration of tents beneath the Karakoram mountains" },
  campingImage: { url: "/images/camping/valley-tent.webp", alt: "Illustration of a tent beside mountain grasses" },
};

export function getCampingImage(content: Record<string, string>, key: string) {
  const fallback = defaultImages[key as keyof typeof defaultImages] ?? defaultImages.heroImage;
  const url = content[key]?.trim().match(/^https:\/\/res\.cloudinary\.com\/[^\s]+$/)?.[0];
  return {
    url: url ?? fallback.url,
    alt: content[key + "Alt"] || (url ? "Shimshal Heights camping" : fallback.alt),
    illustrative: !url,
  };
}
