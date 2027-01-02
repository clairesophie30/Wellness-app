/** Lower case, without accents, so "cafe" finds "Café". */
const plain = (text) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/**
 * Pebbles that contain every word typed, anywhere: the name, the note, the
 * details, the date, or the animal it belongs to. Newest first.
 */
export function searchRocks(rocks, query, { momentsOnly = false, animals = [] } = {}) {
  const words = plain(query).split(/\s+/).filter(Boolean);
  return rocks
    .filter((rock) => {
      if (momentsOnly && rock.kind !== "moment") return false;
      const animal = animals.find((a) => a.id === rock.animalId);
      const text = plain(
        [rock.title, rock.note, rock.kindLabel, rock.dateLabel, ...(rock.details ?? []).map((d) => d.value), animal?.name, animal?.feeling]
          .filter(Boolean)
          .join(" "),
      );
      return words.every((word) => text.includes(word));
    })
    .sort((a, b) => (a.sortDate < b.sortDate ? 1 : -1));
}
