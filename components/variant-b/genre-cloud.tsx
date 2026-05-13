"use client";

import { variantGenres } from "@/lib/variant-b-data";

export function GenreCloud({ active, onSelect }: { active: string; onSelect: (genre: string) => void }) {
  return (
    <div className="b-genre-cloud" aria-label="Genres">
      {variantGenres.map((genre) => (
        <button key={genre} className={active === genre ? "active" : ""} onClick={() => onSelect(genre)}>
          {genre}
        </button>
      ))}
    </div>
  );
}
