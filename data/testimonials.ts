export type Testimonial = {
  name: string;
  role: string;
  rating: number;
  comment: string;
  avatar?: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Avery Collins",
    role: "Product Designer · Cascade Studio",
    rating: 5,
    comment:
      "Lumina makes it effortless to spot design trends. The curation saves me hours every week.",
  },
  {
    name: "Riya Patel",
    role: "Design Lead · Northwind",
    rating: 4,
    comment:
      "The gallery feels premium and focused. I can quickly find references for client decks.",
  },
  {
    name: "Mateo Rivera",
    role: "Founder · Layered Labs",
    rating: 5,
    comment:
      "Every project I click has strong UX polish. It’s my go-to resource for inspiration.",
  },
  {
    name: "Sloane Wright",
    role: "Brand Designer · Driftline",
    rating: 4,
    comment:
      "Love the variety and the typography-forward picks. The weekly drops are solid.",
  },
  {
    name: "Kenji Nakamura",
    role: "Creative Director · Studio K",
    rating: 5,
    comment:
      "A clean, curated archive that always sparks new ideas. Highly recommended.",
  },
];
