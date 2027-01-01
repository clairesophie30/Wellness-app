import { useState } from "react";
import { Link } from "react-router";
import { useAppData } from "../../data/AppDataProvider.jsx";
import BackLink from "../../components/BackLink.jsx";
import CardPager from "../../components/CardPager.jsx";

export default function Evidence() {
  const { data } = useAppData();
  const cards = data.cards.filter((c) => c.kind === "evidence" && !c.archived).sort((a, b) => a.order - b.order);
  const [index, setIndex] = useState(0);

  if (cards.length === 0) {
    return (
      <main className="flex min-h-dvh flex-col p-4 pb-24">
        <BackLink />
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <p className="max-w-xs text-[15px] leading-relaxed text-muted">
            Nothing here yet. When you reach out to someone and it goes okay, this can keep a record of it — proof from
            your own life, for the nights the belief gets loud.
          </p>
        </div>
      </main>
    );
  }

  const card = cards[Math.min(index, cards.length - 1)];
  return (
    <main className="flex min-h-dvh flex-col p-4 pb-24">
      <BackLink />
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <p className="text-sm text-muted">{card.title}</p>
        <p className="mt-4 max-w-sm text-xl leading-relaxed text-text">{card.body}</p>
      </div>
      <CardPager index={index} count={cards.length} onChange={setIndex} />
      <Link to="/settings" className="self-center pt-4 text-xs text-muted underline decoration-border">
        edit these in Settings
      </Link>
    </main>
  );
}
