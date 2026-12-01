import "./parcel-map.css";

// Illustrative parcel map: a grid of land parcels coloured by type, one selected,
// with a detail tooltip. The values shown are an example, not real data.
// r = residential, c = commercial, g = government. Parcel 14 is the selected one.
const GRID = [
  "r g g r r r c c",
  "r r r c c g g g",
  "c c r g g r r r",
].map((row) => row.split(" "));

const NAMES = { r: "Residential", c: "Commercial", g: "Government" };
const SELECTED = { row: 1, col: 3 };

export default function ParcelMap() {
  return (
    <figure className="pm" role="img" aria-label="Illustrative parcel map: land parcels coloured as residential, commercial or government, with the details of Parcel 14 shown">
      <div className="pm-grid" aria-hidden="true">
        {GRID.flatMap((row, r) =>
          row.map((t, c) => {
            const sel = r === SELECTED.row && c === SELECTED.col;
            return <i key={`${r}-${c}`} className={`pm-cell pm-${t}${sel ? " pm-sel" : ""}`} />;
          })
        )}
        <div className="pm-tip">
          <strong>Parcel 14</strong>
          <dl>
            <div><dt>Type</dt><dd>Commercial</dd></div>
            <div><dt>Owner</dt><dd>Meridian Holdings</dd></div>
            <div><dt>Area</dt><dd>2,400 m²</dd></div>
            <div><dt>Status</dt><dd>Leased</dd></div>
          </dl>
        </div>
      </div>
      <figcaption className="pm-legend" aria-hidden="true">
        {Object.entries(NAMES).map(([k, n]) => (
          <span key={k}><i className={`pm-dot pm-${k}`} />{n}</span>
        ))}
        <em>Illustrative example</em>
      </figcaption>
    </figure>
  );
}
