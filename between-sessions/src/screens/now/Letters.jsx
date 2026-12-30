import { useState } from "react";
import { useAppData } from "../../data/AppDataProvider.jsx";
import BackLink from "../../components/BackLink.jsx";
import CardPager from "../../components/CardPager.jsx";

export default function Letters() {
  const { data } = useAppData();
  const letters = data.cards.filter((c) => c.kind === "letter").sort((a, b) => a.order - b.order);
  const [index, setIndex] = useState(0);

  if (letters.length === 0) {
    return (
      <main className="flex min-h-dvh flex-col p-4 pb-24">
        <BackLink />
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <p className="max-w-xs text-[15px] leading-relaxed text-muted">
            No letters yet. Someday, on a good day, you might write one — a few lines from the clearest version of you,
            kept for the version of you reading this now. It will be here when you do.
          </p>
        </div>
      </main>
    );
  }

  const letter = letters[Math.min(index, letters.length - 1)];
  return (
    <main className="flex min-h-dvh flex-col p-4 pb-24">
      <BackLink />
      <article className="flex flex-1 flex-col justify-center">
        <h1 className="max-w-sm text-2xl font-semibold leading-snug text-text">{letter.title}</h1>
        <p className="mt-6 max-w-sm whitespace-pre-line text-[17px] leading-[1.9] text-text">{letter.body}</p>
      </article>
      <CardPager index={index} count={letters.length} onChange={setIndex} />
    </main>
  );
}
