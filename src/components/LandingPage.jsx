import { ArrowUpRight } from "lucide-react";
import "./landing.css";

// A link that opens in a new tab when it leaves the site.
function Cta({ href, external, className, children }) {
  const ext = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a href={href} className={`btn ${className}`} {...ext}>
      {children}
      {external && <span className="sr">(opens in a new tab)</span>}
    </a>
  );
}

// `visual` (optional) replaces the product image with a custom component.
export default function LandingPage({ c, visual }) {
  return (
    <>
      <header className="top">
        <div className="wrap top-in">
          <span className="brand">{c.brand}</span>
          <Cta href={c.nav.href} external={c.nav.external} className="btn-white btn-sm">
            {c.nav.label} <ArrowUpRight size={14} aria-hidden="true" />
          </Cta>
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
            <p>{c.hero.sub}</p>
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

          <section className="features" aria-labelledby="features-title">
            <h2 id="features-title">{c.features.title}</h2>
            <div className="cards" data-count={c.features.cards.length}>
              {c.features.cards.map(([t, d]) => (
                <article key={t}>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </article>
              ))}
            </div>
          </section>
        </div>

        <section className="problem" aria-labelledby="problem-title">
          <div className="wrap">
            <div className={c.problem.image ? "problem-split" : undefined}>
              <div>
                <span className="label">{c.problem.label}</span>
                <h2 id="problem-title">{c.problem.title}</h2>
                <p className="sub">{c.problem.sub}</p>
                {c.problem.quote && <blockquote>{c.problem.quote}</blockquote>}
              </div>
              {c.problem.image && (
                <figure className="problem-photo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.problem.image.src} alt={c.problem.image.alt} loading="lazy" style={{ objectPosition: c.problem.image.pos || "center" }} />
                </figure>
              )}
            </div>
            {c.problem.cards && (
              <div className="cards cards-light" data-count={c.problem.cards.length}>
                {c.problem.cards.map(([t, d]) => (
                  <article key={t}>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="dark" aria-labelledby="dark-title">
          <div className="wrap">
            <h2 id="dark-title">{c.dark.title}</h2>
            {c.dark.sub && <p className="sub">{c.dark.sub}</p>}
            {c.dark.chips && (
              <ul className="chips">
                {c.dark.chips.map(([t, tone]) => <li key={t} data-tone={tone}>{t}</li>)}
              </ul>
            )}
            <div className="cards cards-dark" data-count={c.dark.cards.length}>
              {c.dark.cards.map(([t, d]) => (
                <article key={t}>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="final" id="contact" aria-labelledby="final-title">
          <div className="wrap">
            <h2 id="final-title">{c.cta.title}</h2>
            <p>{c.cta.sub}</p>
            <Cta href={c.cta.href} external={c.cta.external} className="btn-white">{c.cta.label}</Cta>
            {c.cta.images && (
              <ul className="final-photos">
                {c.cta.images.map((im) => (
                  <li key={im.src}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={im.src} alt={im.alt} width={900} height={560} loading="lazy" />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <div className="foot-row">
            <strong>{c.brand}</strong>
            {c.footer?.note && <span>{c.footer.note}</span>}
            <small>© {new Date().getFullYear()} {c.brand}</small>
          </div>
        </div>
      </footer>
    </>
  );
}
