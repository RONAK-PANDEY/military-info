"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Clock } from "lucide-react";
import type { Lesson } from "@/lib/types";

export default function LessonPlayer({ lessons }: { lessons: Lesson[] }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  const [answerMessage, setAnswerMessage] = useState("");

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem("atlas-learning-progress") || "{}") as { answers?: Record<string, number>; completed?: Record<string, boolean> };
      setAnswers(saved.answers || {});
      setCompleted(saved.completed || {});
    } catch {
      window.localStorage.removeItem("atlas-learning-progress");
    }
  }, []);

  useEffect(() => {
    if (!answerMessage) return;
    const timeout = window.setTimeout(() => setAnswerMessage(""), 2400);
    return () => window.clearTimeout(timeout);
  }, [answerMessage]);

  const completedCount = Object.values(completed).filter(Boolean).length;

  return (
    <>
      <div className="result-caption" aria-live="polite" style={{ marginBottom: 16 }}>
        Track progress: <strong>{completedCount}</strong> of <strong>{lessons.length}</strong>{" "}
        lessons completed
      </div>
      {answerMessage && <div className="lesson-status" role="status">{answerMessage}</div>}
      <div className="lesson-grid">
        {lessons.map((lesson, idx) => {
          const picked = answers[lesson.id];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === lesson.quiz.correctIndex;
          return (
            <article className="lesson-card" key={lesson.id}>
              <div className="learning-path-top">
                <span>LESSON {String(idx + 1).padStart(2, "0")}</span>
                <span>
                  <Clock size={12} style={{ verticalAlign: "middle", marginRight: 4 }} />
                  {lesson.duration}
                </span>
              </div>
              <h3>{lesson.title}</h3>
              <p className="muted" style={{ fontSize: 12, marginBottom: 10 }}>
                {lesson.summary}
              </p>
              {lesson.content.map((p) => (
                <p key={p} style={{ fontSize: 13, lineHeight: 1.6, marginBottom: 8 }}>
                  {p}
                </p>
              ))}
              {lesson.keyPoints.length > 0 && (
                <ul className="lesson-key-points" style={{ paddingLeft: 18, fontSize: 12, marginBottom: 10 }}>
                  {lesson.keyPoints.map((kp) => (
                    <li key={kp}>{kp}</li>
                  ))}
                </ul>
              )}

              <div className="quiz-box">
                <strong style={{ fontSize: 12 }}>Knowledge check: {lesson.quiz.question}</strong>
                <div className="quiz-options">
                  {lesson.quiz.options.map((opt, optIdx) => {
                    let cls = "quiz-btn";
                    if (isAnswered) {
                      if (optIdx === lesson.quiz.correctIndex) cls += " correct";
                      else if (optIdx === picked) cls += " wrong";
                    }
                    return (
                      <button
                        type="button"
                        key={opt}
                        className={cls}
                        onClick={() => {
                          const nextAnswers = { ...answers, [lesson.id]: optIdx };
                          setAnswers(nextAnswers);
                          if (optIdx === lesson.quiz.correctIndex) {
                            const nextCompleted = { ...completed, [lesson.id]: true };
                            setCompleted(nextCompleted);
                            window.localStorage.setItem("atlas-learning-progress", JSON.stringify({ answers: nextAnswers, completed: nextCompleted }));
                            setAnswerMessage("Correct. This lesson has been saved in your progress.");
                          } else {
                            window.localStorage.setItem("atlas-learning-progress", JSON.stringify({ answers: nextAnswers, completed }));
                            setAnswerMessage("Not quite. Review the explanation and try another answer.");
                          }
                        }}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {isAnswered && (
                  <p
                    className={`quiz-explanation ${isCorrect ? "correct" : "incorrect"}`}
                    style={{
                      fontSize: 11,
                      marginTop: 8,
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <CheckCircle2 size={14} />
                    {lesson.quiz.explanation}
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
