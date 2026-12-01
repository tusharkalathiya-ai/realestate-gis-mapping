"use client";
import { useState } from "react";
import "./parcel-map.css";

// Illustrative parcel map. Click a parcel to see its details; click a legend item
// to highlight one type. The owners, areas and statuses are example values, not real data.
// r = residential, c = commercial, g = government.
const GRID = [
  "r g g r r r c c",
  "r r r c c g g g",
  "c c r g g r r r",
].map((row) => row.split(" "));
const COLS = 8;
const ROWS = GRID.length;

const TYPES = { r: "Residential", c: "Commercial", g: "Government" };
const OWNERS = {
  r: ["Shah Family Trust", "Greenview Homes", "Patel Residences", "Lakeside Housing Society"],
  c: ["Axis Business Park", "Northgate Retail LLP", "Orbit Commercial Estates", "Harbour Trade Centre"],
  g: ["State Housing Board", "Municipal Corporation", "Public Works Department", "Urban Development Authority"],
};
const STATUS = {
  r: ["Occupied", "Vacant", "Under construction"],
  c: ["Leased", "Vacant", "Under construction"],
  g: ["In public use", "Reserved"],
};

// One entry per cell, row by row. Parcel numbers start at 3 so the cell
// shown selected at first reads "Parcel 14".
const PARCELS = GRID.flatMap((row, r) =>
  row.map((t, c) => {
    const i = r * COLS + c;
    return {
      i, r, c, t,
      id: i + 3,
      owner: OWNERS[t][i % 4],
      area: 1200 + ((i * 7) % 13) * 300,
      status: STATUS[t][(i * 5) % STATUS[t].length],
    };
  })
);
// The parcel from the design reference.
const START = 11;
PARCELS[START] = { ...PARCELS[START], owner: "Meridian Holdings", area: 2400, status: "Leased" };

const fmt = (n) => n.toLocaleString("en-US");

export default function ParcelMap() {
  const [sel, setSel] = useState(START);
  const [only, setOnly] = useState(null); // highlighted type, or null for all
  const p = PARCELS[sel];
  const side = p.c >= COLS / 2 ? "left" : "right"; // tooltip opens toward the open space

  return (
    <figure className="pm">
      <div className="pm-grid" role="group" aria-label="Illustrative parcel map. Select a parcel to see its details.">
        {PARCELS.map((q) => (
          <button
            key={q.i}
            type="button"
            className={`pm-cell pm-${q.t}${q.i === sel ? " pm-sel" : ""}${only && only !== q.t ? " pm-dim" : ""}`}
            aria-pressed={q.i === sel}
            aria-label={`Parcel ${q.id}, ${TYPES[q.t]}`}
            onClick={() => setSel(q.i)}
          />
        ))}
        <div
          className={`pm-tip pm-tip-r${p.r} pm-tip-${side}`}
          style={{ "--col": p.c }}
          role="status"
          aria-live="polite"
          key={p.i}
        >
          <strong>Parcel {p.id}</strong>
          <dl>
            <div><dt>Type</dt><dd>{TYPES[p.t]}</dd></div>
            <div><dt>Owner</dt><dd>{p.owner}</dd></div>
            <div><dt>Area</dt><dd>{fmt(p.area)} m²</dd></div>
            <div><dt>Status</dt><dd>{p.status}</dd></div>
          </dl>
        </div>
      </div>
      <figcaption className="pm-legend">
        {Object.entries(TYPES).map(([k, n]) => (
          <button
            key={k}
            type="button"
            className="pm-key"
            aria-pressed={only === k}
            onClick={() => setOnly(only === k ? null : k)}
          >
            <i className={`pm-dot pm-${k}`} />
            {n}
          </button>
        ))}
        <em>Illustrative example</em>
      </figcaption>
    </figure>
  );
}
