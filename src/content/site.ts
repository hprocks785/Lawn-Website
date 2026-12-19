// All site copy facts and photographs live here.
// Photographs are served from public/photos/ so they load reliably in every environment.

export type Photo = { src: string; alt: string; width: number; height: number };

const photo = (file: string, alt: string, width: number, height: number): Photo => ({
  src: `/photos/${file}`,
  alt,
  width,
  height,
});

export const photos = {
  hero: photo("hero.jpg", "A floral wedding mandap on a lawn at sunset", 1792, 1008),
  about: photo("about.jpg", "A flower-draped entrance to a wedding lawn", 1120, 1400),
  wedding: photo("wedding.jpg", "A traditional wedding mandap lit at night", 1050, 1400),
  reception: photo("reception.jpg", "A reception stage with a floral backdrop", 1050, 1400),
  family: photo("family.jpg", "Tables set for a family celebration under lanterns", 1050, 1400),
  community: photo("community.jpg", "Rows of chairs under a draped tent at twilight", 1050, 1400),
  engagement: photo("engagement.jpg", "A floral ring-ceremony stage with two chairs", 1400, 1050),
  anniversary: photo("anniversary.jpg", "A candlelit table for two under fairy lights", 1400, 1050),
  birthday: photo("birthday.jpg", "A birthday dessert table with a balloon arch", 1400, 1050),
  floral: photo("g-floral.jpg", "Hanging garlands of marigold and jasmine", 1050, 1400),
  lights: photo("g-lights.jpg", "A lawn beneath a canopy of fairy lights", 1400, 1050),
  tables: photo("g-tables.jpg", "Long dining tables dressed with flowers and candles", 1400, 1050),
  entrance: photo("g-entrance.jpg", "A walkway through a tunnel of floral arches", 1050, 1400),
  lawn: photo("g-lawn.jpg", "A decorated lawn with chairs facing a floral stage", 1400, 1050),
  details: photo("g-details.jpg", "Brass lamps glowing among rose petals", 1050, 1400),
  cta: photo("cta.jpg", "A petal-strewn aisle leading to a glowing stage at dusk", 1400, 788),
} as const;

// Real photographs of Harsh Lawn, supplied by the owner. The gallery shows only these.
export const venuePhotos: { caption: string; photo: Photo }[] = [
  {
    caption: "The Harsh Lawn entrance",
    photo: photo("real-front.jpg", "The decorated entrance of Harsh Lawn with seating laid out in front", 1263, 711),
  },
  {
    caption: "Floral mandap",
    photo: photo("real-mandap.jpg", "A mandap pillar and canopy covered in flowers and lights at Harsh Lawn", 878, 1280),
  },
  {
    caption: "Wedding stage on the lawn",
    photo: photo("real-lawn-stage.jpg", "A wedding stage on the lawn with a red drape, gold frames and flowers", 1143, 1280),
  },
  {
    caption: "Decorated stage",
    photo: photo("real-hall-stage.jpg", "An indoor stage decorated with a floral ring and garlands", 1263, 927),
  },
];

export const venue = {
  name: "Harsh Lawn",
  locality: "Aunrihar, Ghazipur, Uttar Pradesh",
  addressLines: ["Aunrihar (Aurihar), Ghazipur,", "Uttar Pradesh, India."],
  mapQuery: "Harsh Lawn, Aunrihar, Ghazipur, Uttar Pradesh, India",
} as const;

export const contacts = [
  { name: "Dr. Rajesh Pal", phone: "9984687682" },
  { name: "Ashutosh Pal", phone: "8808600405" },
] as const;

export const telHref = (phone: string) => `tel:+91${phone}`;
export const formatPhone = (phone: string) => `${phone.slice(0, 5)} ${phone.slice(5)}`;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Our Venue", href: "#venue" },
  { label: "Celebrations", href: "#celebrations" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
] as const;
