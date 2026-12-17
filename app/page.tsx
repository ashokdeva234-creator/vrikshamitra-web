
import {
  TreePine,
  ArrowRight,
  Leaf,
  Heart,
  ShieldCheck,
  MapPin,
} from "lucide-react";

const features = [
  {
    icon: TreePine,
    title: "Report a Tree",
    description:
      "Give trees facing removal a chance at a new beginning.",
  },
  {
    icon: Heart,
    title: "Adopt a Tree",
    description:
      "Provide a suitable location for a tree to grow and thrive.",
  },
  {
    icon: ShieldCheck,
    title: "Expert Assessment",
    description:
      "Connect with qualified professionals for responsible relocation.",
  },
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
          <a href="#get-involved">Get Involved</a>
        </nav>

        <a href="#get-involved" className="nav-button">
          Join the Mission
        </a>
      </header>

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">
            <Leaf size={16} /> INDIA'S TREE RELOCATION NETWORK
          </span>

          <h1>
            Every Tree Deserves
            <br />
            <span>A Second Life.</span>
          </h1>

          <p>
            Connecting trees in need with people, places
            and experts who can help protect their future.
            Together, let's build a greener tomorrow.
          </p>

          <div className="hero-actions">
            <a href="#get-involved" className="primary-button">
              Get Started <ArrowRight size={18} />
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

      <section className="features" id="how-it-works">
        <div className="section-heading">
          <span className="eyebrow">BE PART OF THE CHANGE</span>
          <h2>One Mission. Many Ways to Help.</h2>
          <p>
            A connected community working towards responsible
            tree conservation and relocation.
          </p>
        </div>

        <div className="feature-grid">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article className="feature-card" key={feature.title}>
                <div className="feature-icon">
                  <Icon size={28} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <a href="#get-involved">
                  Learn more <ArrowRight size={16} />
                </a>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mission" id="about">
        <span className="eyebrow">OUR PROMISE</span>
        <h2>Preserve First. Relocate Responsibly.</h2>
        <p>
          Relocation is not always the answer. We believe
          every tree deserves an expert assessment, a suitable
          destination and continued care.
        </p>
      </section>

      <section className="join" id="get-involved">
        <h2>Be a Friend of Trees.</h2>
        <p>
          Help us create a future where trees are valued,
          protected and given every possible chance to thrive.
        </p>
        <a href="mailto:hello@vrikshamitra.org" className="primary-button">
          Connect With Us <ArrowRight size={18} />
        </a>
      </section>

      <footer className="footer">
        <a href="/" className="brand">
          <TreePine size={25} />
          <span>VRIKSHAMITRA</span>
        </a>
        <p>Give Trees a Second Life. © 2026 VRIKSHAMITRA.</p>
      </footer>
    </main>
  );
}
