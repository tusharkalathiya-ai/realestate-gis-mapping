import Link from "next/link";
import { ArrowUpRight, Building2, FileText, Globe2, LandPlot, ListTree, MessageSquareText, RefreshCw, Route, UserCog } from "lucide-react";
import { CONTACT } from "@/lib/site";
import ImpactVideo from "./ImpactVideo";
import InView from "./InView";
import "./impact-studies.css";

// Data-foundation icons: a study can name its own (foundation.icons), else the GIS set.
const iconSet = { Globe2, LandPlot, Building2, Route, MessageSquareText, FileText, ListTree, UserCog };
const defaultIcons = ["Globe2", "LandPlot", "Building2", "Route"];
const demoHost = (s) => (s.demo ? s.demo.replace(/^https:\/\//, "") : "");

// Call-to-action pair. Without a live demo, Book a Demo becomes the main button.
function Actions({ s }) {
  return <div className="is-actions">
    {s.demo && <DemoButton href={s.demo} />}
    <Link href={CONTACT} className={`is-button ${s.demo ? "is-button-ghost" : "is-button-light"}`}>Book a Demo <ArrowUpRight size={18} /></Link>
  </div>;
}

function DemoButton({ href, className = "" }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={`is-button is-button-light ${className}`}>View live demo <ArrowUpRight size={18} /><span className="is-sr">(opens in a new tab)</span></a>;
}

function Label({ children }) {
  return <span className="is-label"><i className="is-label-dot" aria-hidden="true" />{children}</span>;
}

// The study page, in order: hero with the product video,
// lead, at a glance, challenge, data foundation, what we built, outcome, closing.
export function ImpactStudy({ study: s }) {
  return <main className="is-page" id="os-main">
    <section className="is-hero">
      <div className="is-hero-panel" style={s.heroBg ? { "--is-hero-bg": `url(${s.heroBg})`, "--is-hero-pos": s.heroPos || "center 45%" } : undefined}>
        <span className="is-eyebrow">{s.eyebrow}</span>
        <h1>{s.title}</h1>
        <p>{s.summary}</p>
        {/* Hero buttons only when there is a live demo; Book a Demo stays in the nav and closing band */}
        {s.demo && <Actions s={s} />}
      </div>
      <div className="is-hero-media">
        <ImpactVideo {...s.video} poster={s.video.poster || s.image} address={s.video.address || demoHost(s)} title={`${s.name} walkthrough`} />
      </div>
      {s.heroCredit && <p className="is-hero-credit">
        Background photo: <a href={s.heroCredit.url} target="_blank" rel="noopener noreferrer">{s.heroCredit.title}</a> by {s.heroCredit.author}, <a href={s.heroCredit.licenseUrl} target="_blank" rel="noopener noreferrer license">{s.heroCredit.license}</a>, via Wikimedia Commons (cropped and tinted).
      </p>}
    </section>

    {/* Key results when the study has numbers; otherwise a short lead */}
    {s.stats ? <section className="is-band is-band-grey is-stats" aria-label="Key results">
      <div className="is-shell">
        <dl>{s.stats.map(([v, l]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>
      </div>
    </section> : s.video.heading && <section className="is-band is-band-grey is-lead-band" aria-labelledby="is-lead-title">
      <div className="is-shell">
        <h2 id="is-lead-title" className="is-lead-title">{s.video.heading}</h2>
        <p className="is-lead-text">{s.video.text}</p>
      </div>
    </section>}

    <section className="is-band is-band-grey is-glance" aria-labelledby="is-glance-title">
      <div className="is-shell">
        <h2 id="is-glance-title"><Label>At a glance</Label></h2>
        <dl data-count={s.glance.length}>{s.glance.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div>
    </section>

    <section className="is-band is-split">
      <div className="is-shell">
        <div><Label>{s.challenge.label}</Label><h2>{s.challenge.title}</h2></div>
        <div className="is-copy">{s.challenge.body.map((p) => <p key={p}>{p}</p>)}</div>
      </div>
    </section>

    <section className="is-band is-band-grey is-foundation">
      <div className="is-shell">
        <div className="is-intro"><Label>{s.foundation.label}</Label><h2>{s.foundation.title}</h2><p>{s.foundation.intro}</p></div>
        <ul className="is-layers">{s.foundation.items.map(([t, d], i) => { const Icon = iconSet[(s.foundation.icons || defaultIcons)[i]] || Globe2; return <li key={t}><Icon size={40} strokeWidth={1.25} aria-hidden="true" /><h3>{t}</h3><p>{d}</p></li>; })}</ul>
        <p className="is-outro">{s.foundation.outro}</p>
      </div>
    </section>

    <section className="is-dark">
      <div className="is-dark-panel">
        <div className="is-shell">
          <div className="is-intro"><Label>{s.solution.label}</Label><h2>{s.solution.title}</h2><p>{s.solution.intro}</p></div>
          <InView className="is-built">
            <div className="is-timeline" aria-hidden="true">{s.solution.steps.map(([n]) => <i key={n} />)}<b /><span className="is-timeline-pulse" /></div>
            <ol className="is-steps">{s.solution.steps.map(([n, t, d]) => <li key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
          </InView>
          {s.solution.note && <p className="is-steps-note"><RefreshCw size={18} aria-hidden="true" />{s.solution.note}</p>}
        </div>
      </div>
    </section>

    <section className="is-band is-split">
      <div className="is-shell">
        <div><Label>{s.outcome.label}</Label><h2>{s.outcome.title}</h2></div>
        <div className="is-copy">{s.outcome.body.map((p) => <p key={p}>{p}</p>)}</div>
      </div>
    </section>

    <ClosingBand title={s.closing} />
  </main>;
}

// Closing band on every Impact Studies page: the same dark band and button,
// with a short "Let’s …" line of its own per study (closing in the data).
function ClosingBand({ title = "Let’s connect" }) {
  return <section className="is-closing" aria-labelledby="is-closing-title">
    <div className="is-shell is-closing-inner">
      <h2 id="is-closing-title">{title}</h2>
      <div className="is-actions"><Link href={CONTACT} className="is-button is-button-light">Book a Demo <ArrowUpRight size={18} /></Link></div>
    </div>
  </section>;
}
