import { countries } from "./data/countries";
import { equipment } from "./data/equipment";
import { scenarios } from "./data/scenarios";
import { articles } from "./data/articles";
import { courseTracks } from "./data/learning";

export type {
  Spec,
  Equipment,
  CountryMetric,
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
    image: "https://images.pexels.com/photos/8108721/pexels-photo-8108721.jpeg?auto=compress&cs=tinysrgb&w=1400",
    href: "/explore?category=Firearms",
  },
  {
    title: "Land systems",
    count: `${equipment.filter((e) => e.category === "Land systems").length} profiles`,
    desc: "Tanks, armoured vehicles, artillery and logistics.",
    icon: "Truck",
    image: "https://images.pexels.com/photos/10983872/pexels-photo-10983872.jpeg?auto=compress&cs=tinysrgb&w=1500",
    href: "/explore?category=Land%20systems",
  },
  {
    title: "Aircraft",
    count: `${equipment.filter((e) => e.category === "Aircraft").length} profiles`,
    desc: "Fighters, bombers, transports and helicopters.",
    icon: "Plane",
    image: "https://images.pexels.com/photos/16620332/pexels-photo-16620332.jpeg?auto=compress&cs=tinysrgb&w=1500",
    href: "/explore?category=Aircraft",
  },
  {
    title: "Naval systems",
    count: `${equipment.filter((e) => e.category === "Naval systems").length} profiles`,
    desc: "Carriers, destroyers, frigates and submarines.",
    icon: "Ship",
    image: "https://images.pexels.com/photos/31301873/pexels-photo-31301873.jpeg?auto=compress&cs=tinysrgb&w=1500",
    href: "/explore?category=Naval%20systems",
  },
  {
    title: "Unmanned systems",
    count: `${equipment.filter((e) => e.category === "Unmanned systems").length} profiles`,
    desc: "Drones, maritime USVs/UUVs and ground robotics.",
    icon: "Bot",
    image: "https://images.pexels.com/photos/35846432/pexels-photo-35846432.jpeg?auto=compress&cs=tinysrgb&w=1400",
    href: "/explore?category=Unmanned%20systems",
  },
  {
    title: "Defence technology",
    count: `${equipment.filter((e) => e.category === "Defence technology").length} profiles`,
    desc: "Radar, air defence, satellite PNT, cyber and AI.",
    icon: "Radar",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1500&q=85",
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

export const siteUpdatedAt = "2026-12-12";
