
import {
  TreePine,
  Leaf,
  Heart,
  ShieldCheck,
  MapPin,
  ArrowRight,
  Sprout,
  Users,
  Building2,
  ClipboardCheck,
  Globe2,
  HandHeart,
  Trees,
  Recycle,
} from "lucide-react";

const pathways = [
  {
    icon: TreePine,
    title: "Report a Tree",
    description:
      "Register a tree that may need relocation and help us explore responsible options.",
    link: "#get-involved",
    action: "Report a tree",
  },
  {
    icon: Heart,
    title: "Adopt a Tree",
    description:
      "Offer a suitable location where a tree can continue growing and thriving.",
    link: "#get-involved",
    action: "Become an adopter",
  },
  {
    icon: ShieldCheck,
    title: "Expert Network",
    description:
      "Connect with qualified professionals for tree assessments and guidance.",
    link: "#professionals",
    action: "Explore experts",
  },
  {
    icon: Sprout,
    title: "Service Partners",
    description:
      "Join our network of professionals supporting responsible tree relocation.",
    link: "#professionals",
    action: "Become a partner",
  },
];

const audiences = [
  {
    icon: Users,
    title: "Individuals & Communities",
    description:
      "Protect trees around homes, neighbourhoods and community spaces.",
  },
  {
    icon: Building2,
    title: "Businesses & Industries",
    description:
      "Explore responsible tree conservation solutions for development projects.",
  },
  {
    icon: HandHeart,
    title: "CSR & NGOs",
    description:
      "Participate in meaningful conservation and green initiatives.",
  },
  {
    icon: Globe2,
    title: "Government & Institutions",
    description:
      "Connect with conservation professionals and coordinated tree-care networks.",
  },
];

const principles = [
  "Preserve existing trees whenever possible.",
  "Assess relocation feasibility before recommending action.",
  "Match trees with suitable receiving locations.",
  "Encourage continued care and health monitoring.",
];

export default function Home() {
  return (
    <main>
      <header className="header">
        <a href="/" className="brand">
          <TreePine size={34} />
          <span>VRIKSHAMITRA</span>
        </a>

        <nav>
          <a href="#about">About</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#services">Services</a>
          <a href="#professionals">Partners</a>
          <a href="/trees">Discover Trees</a>
          <a href="/adopt">Adopt a Tree</a>
          <a href="/report">Report a Tree</a>
          <a href="/experts">Expert Network</a>
          <a href="/partners">Service Partners</a>
        </nav>

        <a href="#get-involved" className="nav-button">
          Join Us <ArrowRight size={16} />
        </a>
      </header>

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">
            <Leaf size={17} /> INDIA'S TREE RELOCATION & CONSERVATION NETWORK
          </span>

          <h1>
            Every Tree Deserves
            <br />
            <span>A Second Life.</span>
          </h1>

          <p>
            A tree is more than a part of the landscape.
            It is a living legacy. We connect people,
            suitable locations and professionals to
            support responsible tree conservation.
          </p>

          <div className="hero-actions">
            <a href="#services" className="primary-button">
              Explore Our Services <ArrowRight size={18} />
            </a>
            <a href="#about" className="secondary-button">
              Discover Our Mission
            </a>
          </div>

          <div className="hero-note">
            <MapPin size={17} />
            Building a nationwide network, starting in India.
          </div>
        </div>

        <div className="hero-art">
          <div className="tree-circle">
            <TreePine size={170} strokeWidth={1.1} />
            <span>GROW · PROTECT · PRESERVE</span>
          </div>
        </div>
      </section>

      <section className="intro" id="about">
        <span className="eyebrow">A FRIEND OF EVERY TREE</span>
        <h2>Welcome to VRIKSHAMITRA</h2>
        <p>
          VRIKSHAMITRA means Friend of Trees.
          We envision a connected ecosystem where
          tree owners, adopters, experts, service
          providers and organisations work together
          for a greener future.
        </p>
      </section>

      <section className="features" id="services">
        <div className="section-heading">
          <span className="eyebrow">EXPLORE OUR PLATFORM</span>
          <h2>Many Ways to Make a Difference</h2>
          <p>
            Whether you want to protect a tree,
            provide a new home or contribute your
            expertise, there is a place for you here.
          </p>
        </div>

        <div className="feature-grid">
          {pathways.map((item) => {
            const Icon = item.icon;
            return (
              <article className="feature-card" key={item.title}>
                <div className="feature-icon">
                  <Icon size={28} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <a href={item.link}>
                  {item.action} <ArrowRight size={16} />
                </a>
              </article>
            );
          })}
        </div>
      </section>

      <section className="audience" id="professionals">
        <div className="section-heading">
          <span className="eyebrow">A SHARED GREEN MISSION</span>
          <h2>Everyone Has a Role to Play</h2>
          <p>
            Conservation becomes stronger when
            individuals and organisations work together.
          </p>
        </div>

        <div className="audience-grid">
          {audiences.map((item) => {
            const Icon = item.icon;
            return (
              <article className="audience-card" key={item.title}>
                <Icon size={30} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="process" id="how-it-works">
        <div className="section-heading">
          <span className="eyebrow">HOW IT WORKS</span>
          <h2>A Thoughtful Journey for Every Tree</h2>
          <p>
            Responsible conservation begins with
            understanding the tree and its needs.
          </p>
        </div>

        <div className="process-grid">
          <article>
            <span>01</span>
            <Trees size={30} />
            <h3>Identify</h3>
            <p>Share tree details, photographs and location information.</p>
          </article>
          <article>
            <span>02</span>
            <ClipboardCheck size={30} />
            <h3>Assess</h3>
            <p>Evaluate whether preservation or relocation is appropriate.</p>
          </article>
          <article>
            <span>03</span>
            <MapPin size={30} />
            <h3>Match</h3>
            <p>Explore suitable receiving locations and qualified partners.</p>
          </article>
          <article>
            <span>04</span>
            <Sprout size={30} />
            <h3>Monitor</h3>
            <p>Document progress and encourage continued tree care.</p>
          </article>
        </div>
      </section>

      <section className="mission">
        <Recycle size={38} />
        <span className="eyebrow">OUR CONSERVATION PRINCIPLES</span>
        <h2>Preserve First. Relocate Responsibly.</h2>
        <p>
          Relocation is not always the answer.
          Every tree deserves a careful assessment,
          a suitable destination and continued care.
        </p>
        <ul>
          {principles.map((principle) => (
            <li key={principle}>
              <Leaf size={17} /> {principle}
            </li>
          ))}
        </ul>
      </section>

      <section className="join" id="get-involved">
        <span className="eyebrow">YOUR JOURNEY STARTS HERE</span>
        <h2>Be a Friend of Trees.</h2>
        <p>
          Join a growing community committed to
          protecting trees and creating greener spaces
          for future generations.
        </p>
        <a href="mailto:hello@vrikshamitra.org" className="primary-button">
          Connect With Us <ArrowRight size={18} />
        </a>
      </section>

      <footer className="footer">
        <a href="/" className="brand">
          <TreePine size={28} />
          <span>VRIKSHAMITRA</span>
        </a>
        <p>Give Trees a Second Life. © 2026 VRIKSHAMITRA.</p>
        <a href="#about">Back to top ↑</a>
      </footer>
    </main>
  );
}
