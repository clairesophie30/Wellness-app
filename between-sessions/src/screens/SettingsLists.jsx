import { useAppData } from "../data/AppDataProvider.jsx";
import ListEditor from "../components/ListEditor.jsx";

const newId = (prefix) => `${prefix}-${Date.now().toString(36)}`;

const PERSON_FIELDS = [
  { key: "name", label: "Name", required: true },
  { key: "phone", label: "Phone number", type: "tel", placeholder: "optional" },
  { key: "note", label: "Why they’re safe to text", multiline: true },
  { key: "opener", label: "A first text, ready to send", multiline: true },
];
const EVIDENCE_FIELDS = [
  { key: "title", label: "Title", required: true },
  { key: "body", label: "What happened", multiline: true, required: true },
];
const LETTER_FIELDS = [
  { key: "title", label: "Title", required: true },
  { key: "body", label: "Letter", multiline: true, required: true },
];
const STRATEGY_FIELDS = [
  { key: "label", label: "What helps?", required: true },
  { key: "note", label: "A note to yourself (optional)", multiline: true },
];
const ANIMAL_FIELDS = [
  { key: "name", label: "Name", required: true },
  { key: "feeling", label: "What feeling is it?", required: true },
  {
    key: "species",
    label: "Animal",
    options: [
      { value: "squirrel", label: "Squirrel" },
      { value: "lamb", label: "Lamb" },
    ],
  },
];
const COMMITMENT_FIELDS = [{ key: "label", label: "What is it?", required: true }];

/** The parts of the app people fill in themselves. */
export default function SettingsLists() {
  const { data, update } = useAppData();

  /** Adds to, or edits an item in, one of the stored lists. */
  const saveTo = (list, prefix, extra) => (values, id) =>
    update((d) => {
      d[list] = id
        ? d[list].map((item) => (item.id === id ? { ...item, ...values } : item))
        : [...d[list], { ...values, ...extra?.(d), id: newId(prefix) }];
    });

  const removeFrom = (list) => (id) =>
    update((d) => {
      d[list] = d[list].filter((item) => item.id !== id);
    });

  // Archived rather than deleted, so past days in History keep their labels.
  const archiveCommitment = (id) =>
    update((d) => {
      d.commitments = d.commitments.map((c) => (c.id === id ? { ...c, archived: true } : c));
    });

  // Archived rather than deleted, because every pebble stays in the box.
  const archiveEvidence = (id) =>
    update((d) => {
      d.cards = d.cards.map((c) => (c.id === id ? { ...c, archived: true } : c));
    });

  const cardsOf = (kind) => data.cards.filter((c) => c.kind === kind && !c.archived).sort((a, b) => a.order - b.order);
  const newCard = (kind) => (d) => ({
    kind,
    order: d.cards.reduce((max, card) => Math.max(max, card.order), -1) + 1,
    createdAt: new Date().toISOString(),
  });

  return (
    <>
      <ListEditor
        title="Safe people"
        hint="Shown on Reach out."
        addLabel="Add a person"
        items={data.contacts}
        fields={PERSON_FIELDS}
        onSave={saveTo("contacts", "p")}
        onRemove={removeFrom("contacts")}
      />
      <ListEditor
        title="Evidence"
        hint="Things that really happened, for when the belief gets loud. Removing one keeps its pebble in the box."
        addLabel="Add evidence"
        items={cardsOf("evidence")}
        fields={EVIDENCE_FIELDS}
        onSave={saveTo("cards", "card", newCard("evidence"))}
        onRemove={archiveEvidence}
      />
      <ListEditor
        title="Letters"
        hint="From you on a good day, to you on a hard one."
        addLabel="Write a letter"
        items={cardsOf("letter")}
        fields={LETTER_FIELDS}
        onSave={saveTo("cards", "card", newCard("letter"))}
        onRemove={removeFrom("cards")}
      />
      <ListEditor
        title="When it’s strong (7–10)"
        hint="Things that bring it down. No thinking required."
        addLabel="Add something"
        items={data.strategies.filter((s) => s.tier === "regulate")}
        fields={STRATEGY_FIELDS}
        onSave={saveTo("strategies", "s", () => ({ tier: "regulate" }))}
        onRemove={removeFrom("strategies")}
      />
      <ListEditor
        title="When it’s medium (4–6)"
        hint="Things that help you settle before looking closer."
        addLabel="Add something"
        items={data.strategies.filter((s) => s.tier === "settle")}
        fields={STRATEGY_FIELDS}
        onSave={saveTo("strategies", "s", () => ({ tier: "settle" }))}
        onRemove={removeFrom("strategies")}
      />
      <ListEditor
        title="Animals in the box"
        hint="Feelings you know well. Removing one keeps its rocks."
        addLabel="Add an animal"
        items={data.animals}
        fields={ANIMAL_FIELDS}
        onSave={saveTo("animals", "animal")}
        onRemove={removeFrom("animals")}
      />
      <ListEditor
        title="Today’s things"
        hint="The small list on Today. Removing one keeps it in past days."
        addLabel="Add a thing"
        items={data.commitments.filter((c) => !c.archived)}
        fields={COMMITMENT_FIELDS}
        onSave={saveTo("commitments", "c", () => ({ createdAt: new Date().toISOString() }))}
        onRemove={archiveCommitment}
      />
    </>
  );
}
