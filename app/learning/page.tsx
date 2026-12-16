import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, BookOpen, BrainCircuit, GraduationCap, Search } from "lucide-react";
import { courseTracks, learningTopics } from "@/lib/data";

export const metadata: Metadata = {
  title: "Lessons | Military Technology and Geopolitics",
  description:
    "Short lessons on military technology, geopolitics and strategy, with questions to check what you understood.",
  alternates: { canonical: "/learning" },
};

export default function LearningPage() {
  const lessonCount = courseTracks.reduce(
    (total, track) => total + track.lessons.length,
    0
  );

  return (
    <>
      <section className="learning-hero page-hero">
        <div className="section-kicker light-kicker">LESSONS</div>
        <h1>
          Start with the basics.
          <br />
          <em>Keep asking questions.</em>
        </h1>
        <p>
          Work through {lessonCount} short lessons on military technology,
          geopolitics and strategy. Each one ends with a question to check what
          stuck.
        </p>
        <a href="#courses" className="light-button">
          Choose a lesson path <ArrowUpRight size={16} />
        </a>
      </section>

      <section className="section-block page-content-block">
        <div className="section-heading">
          <div>
            <div className="section-kicker">LESSON PATHS</div>
            <h2>Pick a subject</h2>
            <p>Take one path at a time. Come back when you need a refresher.</p>
          </div>
          <GraduationCap size={26} className="section-heading-icon" aria-hidden="true" />
        </div>

        <div className="learning-path-grid" id="courses">
          {learningTopics.map((topic, index) => (
            <Link
              href={`/learning/${topic.slug}`}
              className="learning-path"
              key={topic.slug}
            >
              <div className="learning-path-top">
                <span>PATH {String(index + 1).padStart(2, "0")}</span>
                <span>{topic.level}</span>
              </div>
              <div className="learning-path-icon" aria-hidden="true">
                {index === 0 ? (
                  <BrainCircuit />
                ) : index === 1 ? (
                  <Search />
                ) : index === 2 ? (
                  <BookOpen />
                ) : (
                  <GraduationCap />
                )}
              </div>
              <h3>{topic.title}</h3>
              <p>{topic.desc}</p>
              <div className="learning-path-bottom">
                <span>{topic.time}</span>
                <span>
                  Open this path <ArrowUpRight size={13} aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="content-panel">
          <div className="section-kicker">WHEN A NUMBER MATTERS</div>
          <h2>Go back to the source.</h2>
          <p>
            Lessons are a starting point. For a claim you plan to use, open the
            relevant country, equipment or article page and check its date,
            source and uncertainty notes.
          </p>
          <Link href="/countries" className="text-link">
            Read the country profiles <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="content-panel">
          <div className="section-kicker">A FEW USEFUL TERMS</div>
          <h2>Words you will see in the lessons</h2>
          <div className="glossary-grid">
            {[
              ["Geopolitics", "How geography, power, interests and international relations influence one another."],
              ["Deterrence", "An effort to discourage an action by shaping expectations about its consequences."],
              ["Autonomy", "A system's ability to perform selected functions without continuous direct human input."],
              ["Interoperability", "The ability of different organisations or systems to work together."],
              ["Escalation", "An increase in the intensity, scope or seriousness of a dispute or crisis."],
              ["Resilience", "The ability to prepare for, absorb, adapt to and recover from disruption."],
            ].map(([term, definition]) => (
              <div key={term}>
                <strong>{term}</strong>
                <p>{definition}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
