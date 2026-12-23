import s from "./home.module.css";

const STEPS = [
  {
    title: "Tell me what you need",
    text: "Share your goals, users and deadline through the project form.",
    tone: s.stepCoral,
  },
  {
    title: "Get a clear scope",
    text: "I come back with questions, a plan and an estimate before writing any code.",
    tone: s.stepPeach,
  },
  {
    title: "Ship in short iterations",
    text: "You test working builds early, and we refine until it's live.",
    tone: s.stepSky,
  },
];

export default function Process() {
  return (
    <section className="sec" aria-labelledby="process-title">
      <div className="wrap">
        <h2 id="process-title" className={`h2 ${s.center} ${s.narrow}`} data-reveal="title">
          Three steps from idea to a shipped app
        </h2>
        <ol className={s.steps}>
          {STEPS.map((step, i) => (
            <li key={step.title} data-reveal="card">
              <span className={`${s.stepNum} ${step.tone}`} aria-hidden="true">
                {i + 1}
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
