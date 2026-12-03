import { ArrowUpRight } from "lucide-react";
import VideoPlayer from "./VideoPlayer";
import "./landing.css";

// A link that opens in a new tab when it leaves the site. Without an href it is a plain button.
function Cta({ href, external, className, children }) {
  if (!href) return <button type="button" className={`btn ${className}`}>{children}</button>;
  const ext = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a href={href} className={`btn ${className}`} {...ext}>
      {children}
      {external && <span className="sr">(opens in a new tab)</span>}
    </a>
  );
}

// Every section opens the same way: small label, heading, lead text.
function Head({ id, label, title, sub }) {
  return (
    <div className="head">
      <span className="label">{label}</span>
      <h2 id={id}>{title}</h2>
      {sub && <p className="lead">{sub}</p>}
    </div>
  );
}

function Cards({ items, numbered }) {
  return (
    <div className="cards" data-count={items.length}>
      {items.map(([t, d, img], i) => (
        <article key={t}>
          {img && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="card-img" src={img.src} alt={img.alt} width="900" height="600" loading="lazy" />
          )}
          {numbered && <span className="num">{String(i + 1).padStart(2, "0")}</span>}
          <h3>{t}</h3>
          <p>{d}</p>
        </article>
      ))}
    </div>
  );
}

// `visual` (optional) replaces the product image with a custom component.
export default function LandingPage({ c, visual }) {
  return (
    <>
      <header className="top">
        <div className="wrap top-in">
          <span className="brand">{c.brand}</span>
          {c.nav && (
            <Cta href={c.nav.href} external={c.nav.external} className="btn-white btn-sm">
              {c.nav.label} <ArrowUpRight size={14} aria-hidden="true" />
            </Cta>
          )}
        </div>
      </header>

      <main>
        <section className="hero" style={{ "--hero-bg": `url(${c.hero.bg})`, "--hero-pos": c.hero.bgPos || "center", ...(c.hero.tint && { "--tint-top": c.hero.tint[0], "--tint-mid": c.hero.tint[1], "--tint-bot": c.hero.tint[2] }) }}>
          <div className="wrap hero-in">
            <h1>
              {c.hero.title[0]}
              <br />
              {c.hero.title[1]}
            </h1>
            <p className="lead">{c.hero.sub}</p>
            <div className="hero-actions">
              <Cta href={c.hero.primary.href} external={c.hero.primary.external} className="btn-blue">{c.hero.primary.label}</Cta>
              {c.hero.secondary && (
                <Cta href={c.hero.secondary.href} external={c.hero.secondary.external} className="btn-outline">{c.hero.secondary.label}</Cta>
              )}
            </div>
          </div>
        </section>

        <div className="wrap">
          <figure className="product">
            {visual ? (
              visual
            ) : (
              <>
                {c.product.address && (
                  <div className="product-bar" aria-hidden="true">
                    <i /><i /><i />
                    <span>{c.product.address}</span>
                  </div>
                )}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.product.src} alt={c.product.alt} width={c.product.width} height={c.product.height} />
              </>
            )}
          </figure>

          <dl className="stats" aria-label="Key figures">
            {c.stats.map(([v, l]) => (
              <div key={l}>
                <dd>{v}</dd>
                <dt>{l}</dt>
              </div>
            ))}
          </dl>

          <section className="glance" aria-labelledby="glance-title">
            <h2 id="glance-title" className="label">At a glance</h2>
            <dl data-count={c.glance.length}>
              {c.glance.map(([t, d]) => (
                <div key={t}>
                  <dt>{t}</dt>
                  <dd>{d}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <section className="section tone-grey" aria-labelledby="problem-title">
          <div className="wrap">
            <div className={c.problem.image ? "split" : undefined}>
              <div>
                <Head id="problem-title" label={c.problem.label} title={c.problem.title} sub={c.problem.sub} />
                {c.problem.body?.map((p) => <p key={p} className="body">{p}</p>)}
                {c.problem.quote && <blockquote>{c.problem.quote}</blockquote>}
              </div>
              {c.problem.image && (
                <figure className="photo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.problem.image.src} alt={c.problem.image.alt} loading="lazy" style={{ objectPosition: c.problem.image.pos || "center" }} />
                </figure>
              )}
            </div>
            {c.problem.cards && <Cards items={c.problem.cards} />}
          </div>
        </section>

        <section className="section tone-navy" aria-labelledby="show-title">
          <div className="wrap">
            <Head id="show-title" label={c.showcase.label} title={c.showcase.title} sub={c.showcase.sub} />
          </div>
          <div className="show-screen">
            <VideoPlayer {...c.showcase.video} title={c.showcase.title} />
          </div>
          <div className="wrap">
            <ol className="steps">
              {c.showcase.steps.map(([n, t, d]) => (
                <li key={n}>
                  <span className="num">{n}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ol>
            {c.showcase.note && <p className="note">{c.showcase.note}</p>}
          </div>
        </section>

        <section className="section" aria-labelledby="foundation-title">
          <div className="wrap">
            <Head id="foundation-title" label={c.foundation.label} title={c.foundation.title} sub={c.foundation.sub} />
            <Cards items={c.foundation.cards} numbered />
            <p className="note">{c.foundation.outro}</p>
          </div>
        </section>

        <section className="section tone-grey" aria-labelledby="features-title">
          <div className="wrap">
            <Head id="features-title" label={c.features.label} title={c.features.title} sub={c.features.sub} />
            <Cards items={c.features.cards} />
          </div>
        </section>

        {c.dark && (
          <section className="section tone-black" aria-labelledby="dark-title">
            <div className="wrap">
              <Head id="dark-title" label={c.dark.label} title={c.dark.title} sub={c.dark.sub} />
              {c.dark.chips && (
                <ul className="chips">
                  {c.dark.chips.map(([t, tone]) => <li key={t} data-tone={tone}>{t}</li>)}
                </ul>
              )}
              <Cards items={c.dark.cards} />
            </div>
          </section>
        )}

        <section className="section" aria-labelledby="outcome-title">
          <div className="wrap split split-top">
            <Head id="outcome-title" label={c.outcome.label} title={c.outcome.title} />
            <div>
              {c.outcome.body.map((p) => <p key={p} className="body">{p}</p>)}
            </div>
          </div>
          {c.outcome.image && (
            <div className="wrap">
              <figure className="wide-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.outcome.image.src} alt={c.outcome.image.alt} width="1600" height="640" loading="lazy" />
              </figure>
            </div>
          )}
        </section>

        <section
          className={`final${c.cta.bg ? " final-bg" : ""}`}
          id="contact"
          aria-labelledby="final-title"
          style={c.cta.bg ? { "--final-bg": `url(${c.cta.bg.src})`, "--final-pos": c.cta.bg.pos || "center" } : undefined}
        >
          <div className="wrap">
            <h2 id="final-title">{c.cta.title}</h2>
            <p className="lead">{c.cta.sub}</p>
            <Cta href={c.cta.href} external={c.cta.external} className="btn-white">{c.cta.label}</Cta>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <div className="foot-row">
            <span className="brand">{c.brand}</span>
            {c.footer?.note && <span>{c.footer.note}</span>}
            <small>© {new Date().getFullYear()} {c.brand}</small>
          </div>
        </div>
      </footer>
    </>
  );
}
