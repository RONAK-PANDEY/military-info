export type Spec = { label: string; value: string };

export type Equipment = {
  slug: string;
  name: string;
  category: string;
  type: string;
  origin: string;
  manufacturer: string;
  introduced: string;
  weight: string;
  description: string;
  image: string;
  imageAlt: string;
  imageCredit: string;
  imageLicense?: string;
  imageSourceUrl?: string;
  imageNote?: string;
  operators?: string[];
  quickFacts: Spec[];
  specifications: Spec[];
  history: string;
  role: string;
  variants: string[];
  related: string[];
  updatedAt: string;
  sources: { label: string; url: string }[];
};

export type CountryMetric = {
  label: string;
  value: string;
  year: string;
};

export type CountryInventoryItem = {
  category:
    | "Main battle tanks"
    | "Combat aircraft"
    | "Fighter aircraft"
    | "Aircraft carriers"
    | "Naval vessels"
    | "Nuclear warheads"
    | "Ballistic missiles"
    | "Cruise missiles"
    | "Ballistic-missile submarines"
    | "Strategic bombers"
    | "Military transport aircraft"
    | "Surface-to-air missile systems"
    | "Logistics and transport"
    | "Attack helicopters"
    | "Artillery systems"
    | "Unmanned aircraft"
    | "Paramilitary personnel";
  value: string;
  year: string;
  source: string;
  sourceUrl: string;
  note?: string;
};

export type CountryGalleryItem = {
  src: string;
  alt: string;
  caption: string;
  credit?: string;
  sourceUrl?: string;
  layout?: "panoramic";
};

export type Country = {
  slug: string;
  name: string;
  region: string;
  capital: string;
  government: string;
  currency: string;
  languages: string;
  overview: string;
  image: string;
  imageAlt: string;
  flag: string;
  neighbours: string[];
  keyMetrics?: CountryMetric[];
  inventory?: CountryInventoryItem[];
  serviceBranches?: { name: string; role: string }[];
  gallery?: CountryGalleryItem[];
  sections: { title: string; summary: string; bullets: string[] }[];
  updatedAt: string;
  sources: { label: string; url: string }[];
};

export type ScenarioOption = {
  label: string;
  impacts: Record<string, number>;
  explanation: string;
};

export type Scenario = {
  slug: string;
  title: string;
  category: string;
  duration: string;
  difficulty: string;
  summary: string;
  image: string;
  imageAlt?: string;
  briefing: string;
  indicators: string[];
  choices: ScenarioOption[][];
  debrief: string;
};

export type ArticleDomain = "geopolitics" | "history" | "future-warfare";

export type Article = {
  slug: string;
  domain: ArticleDomain;
  title: string;
  subtitle: string;
  tag: string;
  readTime: string;
  image: string;
  imageAlt: string;
  summary: string;
  sections: { heading: string; body: string; points?: string[] }[];
  keyTakeaways: string[];
  relatedCountries: string[];
  updatedAt: string;
  sources: { label: string; url: string }[];
};

export type QuizQuestion = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type Lesson = {
  id: string;
  title: string;
  duration: string;
  summary: string;
  content: string[];
  keyPoints: string[];
  quiz: QuizQuestion;
};

export type CourseTrack = {
  slug: string;
  title: string;
  desc: string;
  level: string;
  time: string;
  lessons: Lesson[];
};
