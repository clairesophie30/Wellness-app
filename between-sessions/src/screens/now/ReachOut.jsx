import { useState } from "react";
import { Link } from "react-router";
import { useAppData } from "../../data/AppDataProvider.jsx";
import { formatLongDay, todayKey } from "../../data/dates.js";
import BackLink from "../../components/BackLink.jsx";
import { secondaryButtonClass } from "../../components/styles.js";

export default function ReachOut() {
  const { data, markReachedOut, addCard } = useAppData();
  const [contactedId, setContactedId] = useState(null);
  const [savedId, setSavedId] = useState(null);

  const onContact = (id) => {
    markReachedOut();
    setContactedId(id);
  };

  const saveAsEvidence = (id, name) => {
    addCard({
      kind: "evidence",
      title: `Reached out to ${name}`,
      body: `${formatLongDay(todayKey())} — it was hard and I did it anyway, and it went okay.`,
    });
    setSavedId(id);
  };

  return (
    <main className="min-h-dvh p-4 pb-24">
      <BackLink />
      <h1 className="mt-3 text-xl font-semibold">Reach out</h1>

      {data.contacts.length === 0 ? (
        <p className="mt-6 text-[15px] leading-relaxed text-muted">
          No one written down yet. On a clearer day, Settings is where the people who are safe to text would live — with
          your own reasons why.
        </p>
      ) : (
        <ul className="mt-4 flex flex-col gap-4">
          {data.contacts.map((contact) => {
            const contacted = contactedId === contact.id;
            const saved = savedId === contact.id;
            const phone = (contact.phone ?? "").replace(/[^\d+]/g, ""); // "(555) 010-1234" -> "5550101234"
            const smsHref = `sms:${phone}?&body=${encodeURIComponent(contact.opener ?? "")}`;
            return (
              <li key={contact.id} className="rounded-2xl border border-border bg-surface p-4">
                <p className="text-lg font-semibold">{contact.name}</p>
                {contact.note && <p className="mt-3 text-[15px] leading-relaxed text-text">{contact.note}</p>}
                <a
                  href={smsHref}
                  onClick={() => onContact(contact.id)}
                  className="mt-4 block w-full rounded-xl border border-warm/40 bg-warm/15 px-4 py-4 text-center text-[15px] font-medium leading-snug text-warm active:scale-[0.98] touch-manipulation"
                >
                  {contact.opener ? `“${contact.opener}”` : `Text ${contact.name}`}
                </a>
                {phone && (
                  <a
                    href={`tel:${phone}`}
                    onClick={() => onContact(contact.id)}
                    className="mt-2 block text-center text-sm text-muted underline decoration-border"
                  >
                    or call
                  </a>
                )}
                {contacted && !saved && (
                  <button
                    type="button"
                    onClick={() => saveAsEvidence(contact.id, contact.name)}
                    className={`mt-4 w-full ${secondaryButtonClass}`}
                  >
                    it went okay — save this
                  </button>
                )}
                {contacted && saved && (
                  <p className="mt-4 text-center text-sm text-muted">
                    Saved to your evidence.{" "}
                    <Link to="/now/evidence" className="underline decoration-border">
                      See it
                    </Link>
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      )}

      <section className="mt-10 rounded-2xl border border-border bg-surface p-4">
        <h2 className="text-sm text-muted">If you need more than a text tonight</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          988 — call or text (US) ·{" "}
          <a href="tel:988" className="underline decoration-border">
            call
          </a>{" "}
          ·{" "}
          <a href="sms:988" className="underline decoration-border">
            text
          </a>
          <br />
          Crisis Text Line — text{" "}
          <a href="sms:741741?&body=HOME" className="underline decoration-border">
            HOME to 741741
          </a>
        </p>
      </section>
    </main>
  );
}
