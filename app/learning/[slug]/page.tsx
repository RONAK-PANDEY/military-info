import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, GraduationCap } from "lucide-react";
import { courseTracks } from "@/lib/data";
import LessonPlayer from "@/components/LessonPlayer";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const track = courseTracks.find((entry) => entry.slug === slug);
  if (!track) return { title: "Learning track not found" };
  return { title: `${track.title} | Learning Centre`, description: track.desc, alternates: { canonical: `/learning/${track.slug}` } };
}

export function generateStaticParams() {
  return courseTracks.map((track) => ({ slug: track.slug }));
}

export default async function LearningTrackPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const track = courseTracks.find((t) => t.slug === slug);
  if (!track) notFound();

  return (
    <>
      <div className="detail-topline">
        <Link href="/learning">
          <ArrowLeft size={15} /> All learning tracks
        </Link>
        <span>
          Learning Centre / {track.level} · {track.lessons.length} lessons
        </span>
      </div>

      <section className="learning-hero page-hero">
        <div className="section-kicker light-kicker">
          <GraduationCap size={14} /> {track.level.toUpperCase()} TRACK · {track.time.toUpperCase()}
        </div>
        <h1>{track.title}</h1>
        <p>{track.desc}</p>
      </section>

      <section className="section-block page-content-block">
        <LessonPlayer lessons={track.lessons} />
      </section>
    </>
  );
}
