import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NavIcon from "@/components/NavIcons";
import { conditions, treatmentGroups } from "@/lib/nav";
import { bookWa, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found | Dr. Sumit Anand",
  description: "The page you asked for could not be found. Use the treatment, condition and contact links on this page.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" className="nf">
        <section className="nf-hero">
          <div className="wrap nf-grid">
            <div>
              <p className="label"><span className="ey-dot" aria-hidden="true" />404</p>
              <h1>The page has <em>moved</em>, or never existed.</h1>
              <p className="lede">The link may be old, mistyped or part of the previous website. Start again from one of the main sections below, or send a WhatsApp message and the clinic team will point you to the right page.</p>
              <div className="cta-row">
                <a className="btn btn-primary btn-split" href={bookWa} target="_blank" rel="noopener">Ask on WhatsApp <span className="ico" aria-hidden="true">→</span></a>
                <a className="btn btn-ghost" href="/">Back to home</a>
              </div>
            </div>
            <div className="nf-card" aria-label="Clinic contact summary">
              <span>Need help now?</span>
              <b>{site.phoneDisplay}</b>
              <p>{site.hoursText}</p>
              <p className="nf-em">Medical emergency? Call <a href="tel:108">108</a> or <a href="tel:112">112</a>.</p>
            </div>
          </div>
        </section>

        <section className="sec nf-links">
          <div className="wrap">
            <div className="sec-head">
              <p className="label">Start here</p>
              <h2 className="h2">Choose a <em>section</em>.</h2>
            </div>
            <div className="nf-hubs">
              {treatmentGroups.map((g) => (
                <a key={g.href} href={g.href} className="nf-hub">
                  <NavIcon name={g.icon} size={28} />
                  <span>{g.t}</span>
                  <small>{g.items.length} treatment pages</small>
                </a>
              ))}
              <a href="/treatments/" className="nf-hub all">
                <NavIcon name="tkr" size={28} />
                <span>All treatments</span>
                <small>See every option</small>
              </a>
            </div>
            <div className="nf-cx">
              <p className="label accent">Common conditions</p>
              <ul>
                {conditions.map((c) => <li key={c.href}><a href={c.href}><NavIcon name={c.icon} size={18} />{c.t}</a></li>)}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
