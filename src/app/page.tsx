import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { NavHeader } from "./components/NavHeader";
import { PricingTiers } from "./components/PricingTiers";
import { Footer } from "./components/Footer";
import "./home.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const BOOKING_URL =
  "https://outlook.office.com/bookwithme/user/b44ea33c0eb847a3a69babfcdc453315@jefferissoftware.co.uk?anonymous&ismsaljsauthenabled&ep=plink";

// Verbatim extracts from the Google reviews.
const REVIEWS = [
  { text: "He quickly grasped the problem and found a timely solution to resolve it.", name: "Clare Gale" },
  { text: "From our first meeting I felt Finlay understood what we are trying to achieve.", name: "Stewart Dunne, eDivert" },
  { text: "Good work quickly done diligently and effectively.", name: "Ivy Arch Studios" },
];

export default function Page() {
  return (
    <main className="home">
      <div className="home-hero">
        <NavHeader />
        <section className="home-hero-grid">
          <div className="home-hero-copy">
            <h1>Websites for people who are good at their job.</h1>
            <p>
              I&rsquo;m Finlay. I design and build them myself, here in Hove, along with the
              systems that keep the work organised behind them.
            </p>
            <div className="home-actions">
              <a href="#plan" className="home-btn">Get a price</a>
              <a href="#work" className="home-link">See the work</a>
            </div>
          </div>
          <div className="home-portrait">
            <Image src="/finlay-portrait.jpg" alt="Finlay Jefferis at his desk" fill priority sizes="(max-width: 900px) 70vw, 34vw" />
          </div>
        </section>
      </div>

      <section id="work" aria-label="Recent work">
        <Link href="/work/padelquarter" className="job job-padel">
          <div className="job-copy">
            <h2>Padel Quarter</h2>
            <p>A padel club in Portsmouth. The site shows off the courts, and a hub behind it looks after members, enquiries and reviews.</p>
            <span className="job-more">See the project</span>
          </div>
          <div className="job-shot">
            <video src="/padelquarter.mp4" poster="/padelquarter.png" autoPlay loop muted playsInline aria-label="The Padel Quarter homepage" />
          </div>
        </Link>

        <div className="job-pair">
          <Link href="/work/northstar" className="job job-northstar">
            <div className="job-copy">
              <h2>Northstar</h2>
              <p>Plumbing and heating in West Sussex. Reviews and registration up front, and the phone number always in reach.</p>
              <span className="job-more">See the project</span>
            </div>
            <div className="job-shot">
              <Image src="/northstar.png" alt="The Northstar Plumbing & Heating homepage" fill sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
          </Link>
          <Link href="/work/dsoil" className="job job-dsoil">
            <div className="job-copy">
              <h2>D&amp;S Oil Tanks</h2>
              <p>A family firm replacing oil tanks across West Sussex. A clear site that leads straight to a free survey.</p>
              <span className="job-more">See the project</span>
            </div>
            <div className="job-shot">
              <Image src="/dsoil.png" alt="The D&S Oil Tanks homepage" fill sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
          </Link>
        </div>
      </section>

      <section id="about" className="home-about">
        <div className="home-about-copy">
          <h2>You deal with me, start to finish.</h2>
          <p>
            I take the brief, design the site, build it and look after it once it&rsquo;s live. If
            something needs changing, you ring the person who made it.
          </p>
          <p>
            When the website isn&rsquo;t the whole problem, I build what sits behind it too:
            bookings, quotes, invoices and customer records.
          </p>
          <Link href="/work" className="home-link">All the work</Link>
        </div>
        <div className="home-reviews">
          {REVIEWS.map((r) => (
            <figure key={r.name}>
              <blockquote>&ldquo;{r.text}&rdquo;</blockquote>
              <figcaption>{r.name}, on Google</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <PricingTiers />

      <section id="contact" className="home-contact">
        <h2>Or just ring me.</h2>
        <a href="tel:+447887034503" className="home-phone">07887 034503</a>
        <div className="home-contact-links">
          <a href="https://wa.me/447887034503" target="_blank" rel="noreferrer">WhatsApp</a>
          <a href="mailto:hello@jefferissoftware.co.uk">hello@jefferissoftware.co.uk</a>
          <a href={BOOKING_URL} target="_blank" rel="noreferrer">Book a free call</a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
