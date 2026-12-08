/* eslint-disable @next/next/no-img-element -- static export; plain <img> keeps the design's sizing */
import { Brand } from "./logo";
import { ContactForm } from "./contact-form";
import { ExpertiseIcon } from "./expertise-icon";
import { LineMotif } from "./line-motif";
import {
  about,
  asset,
  contact,
  expertise,
  featuredTestimonial,
  fractional,
  fullTime,
  industries,
  logos,
  photos,
  proof,
  testimonials,
} from "@/lib/vector-content";

function Eyebrow({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div className="eyebrow" style={style}>
      <span>{children}</span>
    </div>
  );
}

const Arrow = () => (
  <svg className="arr" aria-label="to" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12h17M14 5.5l6.5 6.5-6.5 6.5" />
  </svg>
);

export function Hero() {
  return (
    <section id="top" className="bg-light has-motif">
      <LineMotif className="motif-hero" />
      <div className="wrap hero">
        <div style={{ minWidth: 0 }}>
          <Eyebrow style={{ marginBottom: 32 }}>Fractional CMO · Product &amp; Growth Executive</Eyebrow>
          <h1 className="h1">Direction for what you build. Momentum for how it scales.</h1>
          <p className="lead">
            <strong>I&apos;m Melanie de Leon, a marketing executive and product strategist.</strong> I help
            founders and leadership teams translate emerging technology into revenue, shaping the experience
            customers adopt and designing the GTM engine behind it.
          </p>
          <div className="ctas">
            <a href="#work" className="btn">Work with Vector CMO</a>
            {/* Desktop: both cards share a row, so land on the section heading.
                Mobile: cards stack, so jump straight to the full-time card. */}
            <a href="#work" className="link only-wide">Explore full-time leadership →</a>
            <a href="#full-time" className="link only-narrow">Explore full-time leadership →</a>
          </div>
        </div>
        <div className="photo">
          <img src={asset(photos.hero.src)} alt={photos.hero.alt} width={1000} height={1250} fetchPriority="high" />
        </div>
      </div>
    </section>
  );
}

export function Proof() {
  return (
    <section aria-label="Proof" className="bg-white proofband">
      <div className="wrap proof">
        {proof.map((p) => {
          const [from, to] = p.n.split("→").map((s) => s.trim());
          return (
            <div key={p.n}>
              <div className="pn">
                {to ? (<>{from} <Arrow /> {to}</>) : p.n}
              </div>
              <div className="pd">{p.d}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function Brands() {
  return (
    <section aria-label="Brands and industries" className="bg-warm">
      <div className="wrap brands">
        <p className="label">Brands I&apos;ve built for</p>
        <ul className="logos">
          {logos.map((l) => (
            <li key={l.name}>
              {l.src ? (
                <img src={asset(l.src)} alt={l.name} loading="lazy" decoding="async" style={{ "--h": `${l.h}px` } as React.CSSProperties} />
              ) : (
                <span className="wordmark">{l.name}</span>
              )}
            </li>
          ))}
        </ul>
        <p className="label" style={{ marginTop: 64, marginBottom: 24 }}>Industries I&apos;ve worked in</p>
        <ul className="inds">
          {industries.map((i) => <li key={i}>{i}</li>)}
        </ul>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="bg-white">
      <div className="wrap sec about">
        <div className="photo">
          <img src={asset(photos.about.src)} alt={photos.about.alt} width={1000} height={1275} loading="lazy" decoding="async" />
        </div>
        <div style={{ minWidth: 0 }}>
          <Eyebrow>About Melanie</Eyebrow>
          <h2 className="h2" style={{ marginBottom: 36 }}>A product-minded leader</h2>
          <div className="prose">
            {about.map((p) =>
              p.startsWith("PULL:") ? (
                <p key={p} className="pull">{p.slice(5)}</p>
              ) : (
                <p key={p}>{p}</p>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Expertise() {
  return (
    <section id="expertise" className="bg-warm has-motif">
      <div className="wrap sec">
        <div className="head head-motif">
          <div className="mclip" aria-hidden="true"><LineMotif className="motif-exp" /></div>
          <Eyebrow>Expertise</Eyebrow>
          <h2 className="h2">Turning insight into growth</h2>
          <p className="intro">Full-funnel ownership, from positioning to revenue.</p>
        </div>
        <div className="exp">
          {expertise.map((x, i) => (
            <div className="xi" key={x.title}>
              <ExpertiseIcon index={i} />
              <div>
                <h3>{x.title}</h3>
                <p>{x.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-warm">
      <div className="wrap sec">
        <div className="head">
          <Eyebrow>Testimonials</Eyebrow>
          <h2 className="h2">What colleagues and clients say</h2>
        </div>
        <figure className="tq feat">
          <blockquote>{featuredTestimonial.quote}</blockquote>
          <figcaption><strong>{featuredTestimonial.name}</strong>{featuredTestimonial.role}</figcaption>
        </figure>
        <div className="tgrid">
          {testimonials.map((t) => (
            <figure className="tq" key={t.name}>
              <blockquote>{t.quote}</blockquote>
              <figcaption><strong>{t.name}</strong>{t.role}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" className="bg-white">
      <div className="wrap sec">
        <div className="head">
          <Eyebrow>Work with me</Eyebrow>
          <h2 className="h2">Two ways to work together</h2>
        </div>
        <div className="wgrid">
          <div className="wc">
            <p className="wk">Vector CMO</p>
            <h3>Senior marketing leadership, without the full-time hire</h3>
            <p>I partner with founders and executive teams at start-ups, scaling tech companies and digital agencies.</p>
            <div>
              <h4>Where I help most</h4>
              <ul className="ticks">{fractional.helps.map((h) => <li key={h}>{h}</li>)}</ul>
            </div>
            <div>
              <h4>Ways to engage</h4>
              <div className="modes">
                {fractional.modes.map((m) => (
                  <div key={m.name}><strong>{m.name}</strong> {m.body}</div>
                ))}
              </div>
            </div>
            <a href="#contact" className="btn">Let&apos;s scope it</a>
          </div>
          <div id="full-time" className="wc alt">
            <p className="wk">Full-time leadership</p>
            <h3>Hiring for the long term?</h3>
            <p>
              I&apos;m open to the right full-time role: CMO at an early-stage company, or a VP, Head-of or Senior
              Director seat leading Product Marketing, Growth, PLG or Digital Strategy.
            </p>
            <div>
              <h4>What I bring</h4>
              <ul className="ticks">{fullTime.brings.map((b) => <li key={b}>{b}</li>)}</ul>
            </div>
            <p className="fit">
              <strong>Fit:</strong> AI-driven or AI-transforming companies in consumer tech, B2B SaaS and digital
              media. Remote in the US or hybrid in Los Angeles.
            </p>
            <a href="#contact" className="btn btn-ghost">Start a conversation</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="bg-warm has-motif">
      <LineMotif className="motif-contact" />
      <div className="wrap sec contact">
        <div style={{ minWidth: 0 }}>
          <Eyebrow>Contact</Eyebrow>
          <h2 className="h2">Let&apos;s talk about what&apos;s next</h2>
          <p className="cbody">
            Tell me about your company and what you&apos;re working on. Fractional engagement or full-time role, it
            starts the same way: a conversation.
          </p>
          <p className="where">Based in Los Angeles. Working with teams across the US.</p>
          <a href={contact.linkedin} className="clink" target="_blank" rel="noreferrer">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            <span>Connect on LinkedIn</span>
          </a>
        </div>
        <div style={{ minWidth: 0 }}>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap footin">
        <div className="brandline">
          <Brand color="#FFFFFF" />
          <span className="tag">Turning Insight into Growth</span>
        </div>
        <div className="footlinks"><span>© 2026 Melanie de Leon</span></div>
      </div>
    </footer>
  );
}
