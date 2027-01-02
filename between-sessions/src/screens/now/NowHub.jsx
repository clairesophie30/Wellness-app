import { Link } from "react-router";
import { useAppData } from "../../data/AppDataProvider.jsx";
import { useGremlin } from "../../gremlin/useGremlin.js";
import Gremlin from "../../gremlin/Gremlin.jsx";
import SpeechBubble from "../../gremlin/SpeechBubble.jsx";

const OPTIONS = [
  { to: "/now/reach-out", title: "Reach out", sub: "Someone who is glad to hear from you", primary: true },
  { to: "/now/check", title: "How strong is it?", sub: "Find what fits this level", primary: false },
  { to: "/now/sit", title: "Sit with it", sub: "Quiet company, nothing to solve", primary: false },
  { to: "/now/set-down", title: "Set a worry down", sub: "See a thought as a thought", primary: false },
  { to: "/now/evidence", title: "Evidence", sub: "Proof it has been wrong before", primary: false },
  { to: "/now/letters", title: "A letter from a good day", sub: "Your own words, from a clearer hour", primary: false },
];

/** "I'm having a hard time" */
export default function NowHub() {
  const { data } = useAppData();
  const life = useGremlin("in-now");
  const { gremlin } = data;

  return (
    <main className="flex min-h-dvh flex-col p-4">
      <div className="mx-auto flex w-full max-w-[190px] flex-col items-center">
        <Gremlin life={life} hue={gremlin.appearance.hue} scale={gremlin.appearance.scale} name={gremlin.name} />
      </div>
      <SpeechBubble line={life.line} />

      <div className="mt-2 flex flex-col gap-3">
        {OPTIONS.map(({ to, title, sub, primary }) => (
          <Link
            key={to}
            to={to}
            className={[
              "rounded-2xl border px-5 transition-colors active:scale-[0.98] touch-manipulation",
              primary ? "border-warm/40 bg-warm/15 py-6" : "border-border bg-surface py-5",
            ].join(" ")}
          >
            <span className={["block font-semibold", primary ? "text-xl text-warm" : "text-lg text-text"].join(" ")}>
              {title}
            </span>
            <span className="mt-0.5 block text-sm text-muted">{sub}</span>
          </Link>
        ))}
      </div>

      <Link to="/now/ground" className="mt-5 self-center text-sm text-muted underline decoration-border">
        or just get through the next minute
      </Link>
    </main>
  );
}
