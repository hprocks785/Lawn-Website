// All site copy facts and photographs live here.
// The photographs are illustrative concept images. To use real photographs of
// Harsh Lawn, replace the matching file in src/assets and keep the key below.
import about from "@/assets/about.jpg.asset.json";
import anniversary from "@/assets/anniversary.jpg.asset.json";
import birthday from "@/assets/birthday.jpg.asset.json";
import community from "@/assets/community.jpg.asset.json";
import cta from "@/assets/cta.jpg.asset.json";
import engagement from "@/assets/engagement.jpg.asset.json";
import family from "@/assets/family.jpg.asset.json";
import details from "@/assets/g-details.jpg.asset.json";
import entrance from "@/assets/g-entrance.jpg.asset.json";
import floral from "@/assets/g-floral.jpg.asset.json";
import lawn from "@/assets/g-lawn.jpg.asset.json";
import lights from "@/assets/g-lights.jpg.asset.json";
import tables from "@/assets/g-tables.jpg.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import realFront from "@/assets/real-front.jpg.asset.json";
import realHallStage from "@/assets/real-hall-stage.jpg.asset.json";
import realLawnStage from "@/assets/real-lawn-stage.jpg.asset.json";
import realMandap from "@/assets/real-mandap.jpg.asset.json";
import reception from "@/assets/reception.jpg.asset.json";
import wedding from "@/assets/wedding.jpg.asset.json";

export type Photo = { src: string; alt: string; width: number; height: number };

const photo = (asset: { url: string }, alt: string, width: number, height: number): Photo => ({
  src: asset.url,
  alt,
  width,
  height,
});

export const photos = {
  hero: photo(hero, "A floral wedding mandap on a lawn at sunset", 1792, 1008),
  about: photo(about, "A flower-draped entrance to a wedding lawn", 1120, 1400),
  wedding: photo(wedding, "A traditional wedding mandap lit at night", 1050, 1400),
  reception: photo(reception, "A reception stage with a floral backdrop", 1050, 1400),
  family: photo(family, "Tables set for a family celebration under lanterns", 1050, 1400),
  community: photo(community, "Rows of chairs under a draped tent at twilight", 1050, 1400),
  engagement: photo(engagement, "A floral ring-ceremony stage with two chairs", 1400, 1050),
  anniversary: photo(anniversary, "A candlelit table for two under fairy lights", 1400, 1050),
  birthday: photo(birthday, "A birthday dessert table with a balloon arch", 1400, 1050),
  floral: photo(floral, "Hanging garlands of marigold and jasmine", 1050, 1400),
  lights: photo(lights, "A lawn beneath a canopy of fairy lights", 1400, 1050),
  tables: photo(tables, "Long dining tables dressed with flowers and candles", 1400, 1050),
  entrance: photo(entrance, "A walkway through a tunnel of floral arches", 1050, 1400),
  lawn: photo(lawn, "A decorated lawn with chairs facing a floral stage", 1400, 1050),
  details: photo(details, "Brass lamps glowing among rose petals", 1050, 1400),
  cta: photo(cta, "A petal-strewn aisle leading to a glowing stage at dusk", 1400, 788),
} as const;

// Real photographs of Harsh Lawn, supplied by the owner. The gallery shows only these.
export const venuePhotos: { caption: string; photo: Photo }[] = [
  {
    caption: "The Harsh Lawn entrance",
    photo: photo(realFront, "The decorated entrance of Harsh Lawn with seating laid out in front", 1263, 711),
  },
  {
    caption: "Floral mandap",
    photo: photo(realMandap, "A mandap pillar and canopy covered in flowers and lights at Harsh Lawn", 878, 1280),
  },
  {
    caption: "Wedding stage on the lawn",
    photo: photo(realLawnStage, "A wedding stage on the lawn with a red drape, gold frames and flowers", 1143, 1280),
  },
  {
    caption: "Decorated stage",
    photo: photo(realHallStage, "An indoor stage decorated with a floral ring and garlands", 1263, 927),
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
