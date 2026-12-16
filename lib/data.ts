import { countries } from "./data/countries";
import { equipment } from "./data/equipment";
import { scenarios } from "./data/scenarios";
import { articles } from "./data/articles";
import { courseTracks } from "./data/learning";

export type {
  Spec,
  Equipment,
  CountryMetric,
  CountryInventoryItem,
  CountryGalleryItem,
  Country,
  ScenarioOption,
  Scenario,
  ArticleDomain,
  Article,
  QuizQuestion,
  Lesson,
  CourseTrack,
} from "./types";

export { countries, equipment, scenarios, articles, courseTracks };

export const categories = [
  {
    title: "Firearms & small arms",
    count: `${equipment.filter((e) => e.category === "Firearms").length} profiles`,
    desc: "Pistols, rifles, machine guns and historical designs.",
    icon: "Crosshair",
    image: "/images/equipment/m4-carbine.png",
    href: "/explore?category=Firearms",
  },
  {
    title: "Land systems",
    count: `${equipment.filter((e) => e.category === "Land systems").length} profiles`,
    desc: "Tanks, armoured vehicles, artillery and logistics.",
    icon: "Truck",
    image: "/images/equipment/m1-abrams.jpg",
    href: "/explore?category=Land%20systems",
  },
  {
    title: "Aircraft",
    count: `${equipment.filter((e) => e.category === "Aircraft").length} profiles`,
    desc: "Fighters, bombers, transports and helicopters.",
    icon: "Plane",
    image: "/images/equipment/f-35-lightning-ii.jpg",
    href: "/explore?category=Aircraft",
  },
  {
    title: "Naval systems",
    count: `${equipment.filter((e) => e.category === "Naval systems").length} profiles`,
    desc: "Carriers, destroyers, frigates and submarines.",
    icon: "Ship",
    image: "/images/equipment/gerald-r-ford-carrier.jpg",
    href: "/explore?category=Naval%20systems",
  },
  {
    title: "Unmanned systems",
    count: `${equipment.filter((e) => e.category === "Unmanned systems").length} profiles`,
    desc: "Drones, maritime USVs/UUVs and ground robotics.",
    icon: "Bot",
    image: "/images/equipment/mq-9-reaper.jpg",
    href: "/explore?category=Unmanned%20systems",
  },
  {
    title: "Defence technology",
    count: `${equipment.filter((e) => e.category === "Defence technology").length} profiles`,
    desc: "Radar, air defence, satellite PNT, cyber and AI.",
    icon: "Radar",
    image: "/images/equipment/aesa-phased-array-radar.jpg",
    href: "/explore?category=Defence%20technology",
  },
];

export const learningTopics = courseTracks.map((t) => ({
  slug: t.slug,
  title: t.title,
  desc: t.desc,
  level: t.level,
  time: t.time,
}));

export const siteUpdatedAt = [...countries, ...equipment, ...articles].reduce(
  (latest, item) => (item.updatedAt > latest ? item.updatedAt : latest),
  "1970-01-01"
);
