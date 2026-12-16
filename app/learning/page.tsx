import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, BookOpen, BrainCircuit, GraduationCap, MessageCircle, Search } from "lucide-react";
import { courseTracks, learningTopics } from "@/lib/data";

export const metadata: Metadata = {
  title: "Learning Centre | Clear Strategic Explanations",
  description: "Study military technology, geopolitics, strategy and AI with short lessons and knowledge checks.",
  alternates: { canonical: "/learning" },
};

export default function LearningPage() {
  const lessonCount = courseTracks.reduce((total, track) => total + track.lessons.length, 0);

  return (
    <>
      <section className="learning-hero page-hero">
        <div className="section-kicker light-kicker">LEARNING CENTRE</div>
        <h1>
          Complex topics.
          <br />
          <em>Clear explanations.</em>
        </h1>
        <p>
          Start with a simple explanation, explore the visual, then test your understanding across
          {lessonCount} structured lessons.
        </p>
        <a href="#courses" className="light-button">
          Browse learning paths <ArrowUpRight size={16} />
        </a>
      </section>

      <section className="section-block page-content-block">
        <div className="section-heading">
          <div>
            <div className="section-kicker">LEARNING PATHS</div>
            <h2>Choose your level</h2>
            <p>Short, structured learning paths with interactive knowledge checks.</p>
          </div>
          <GraduationCap size={26} className="section-heading-icon" />
        </div>

        <div className="learning-path-grid" id="courses">
          {learningTopics.map((t, i) => (
            <Link href={`/learning/${t.slug}`} className="learning-path" key={t.slug}>
              <div className="learning-path-top">
                <span>PATH 0{i + 1}</span>
                <span>{t.level}</span>
              </div>
              <div className="learning-path-icon">
                {i === 0 ? (
                  <BrainCircuit />
                ) : i === 1 ? (
                  <Search />
                ) : i === 2 ? (
                  <BookOpen />
                ) : (
                  <GraduationCap />
                )}
              </div>
              <h3>{t.title}</h3>
              <p>{t.desc}</p>
              <div className="learning-path-bottom">
                <span>{t.time}</span>
                <span>
                  Start lessons <ArrowUpRight size={13} style={{ verticalAlign: "middle" }} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="content-panel">
          <div className="section-kicker">LEARN WITH ATLAS AI</div>
          <h2>Ask a question in your own words</h2>
          <p>
            Use the Atlas AI button at the bottom-right of the screen to ask for definitions,
            comparisons, simple explanations and related learning resources. Gemini API access
            requires your own key in the server environment file.
          </p>
          <div className="learning-ai-note">
            <div className="learning-ai-icon">
              <MessageCircle size={21} />
            </div>
            <div>
              <strong>Atlas AI is an assistant, not a source of truth.</strong>
              <span>Verify important facts against the source links shown on each profile.</span>
            </div>
          </div>
        </div>

        <div className="content-panel">
          <div className="section-kicker">GLOSSARY STARTER</div>
          <h2>Terms worth knowing</h2>
          <div className="glossary-grid">
            {[
              ["Geopolitics", "How geography, power, interests and international relations influence one another."],
              ["Deterrence", "A strategy intended to discourage an action by shaping an opponent's expectations of consequences."],
              ["Autonomy", "A system's ability to perform selected functions without continuous direct human input."],
              ["Interoperability", "The ability of different organisations or systems to work together."],
              ["Escalation", "An increase in the intensity, scope or seriousness of a dispute or crisis."],
              ["Resilience", "The ability to prepare for, absorb, adapt to and recover from disruption."],
            ].map((t) => (
              <div key={t[0]}>
                <strong>{t[0]}</strong>
                <p>{t[1]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
