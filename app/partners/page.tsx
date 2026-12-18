
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  TreePine,
  Leaf,
  Building2,
  MapPin,
  BriefcaseBusiness,
  Send,
  ShieldCheck,
} from "lucide-react";

const partnerCategories = [
  "Tree Transplantation Company",
  "Crane and Heavy Machinery Provider",
  "Tree Transportation Service",
  "Tree Nursery / Plant Supplier",
  "Tree Maintenance Agency",
  "Environmental Service Company",
  "Landscaping Company",
  "Other",
];

export default function PartnersPage() {
  const [form, setForm] = useState({
    company: "",
    category: "",
    registration: "",
    experience: "",
    location: "",
    serviceArea: "",
    contact: "",
    mobile: "",
    email: "",
    website: "",
    services: "",
    description: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function updateField(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="partners-page">
      <header className="partners-header">
        <Link href="/" className="back-link">
          <ArrowLeft size={18} /> Back to Home
        </Link>
        <div className="partners-brand">
          <TreePine size={28} />
          <strong>VRIKSHAMITRA</strong>
        </div>
      </header>

      <section className="partners-hero">
        <span className="partners-eyebrow">
          <Leaf size={16} /> STRONGER TOGETHER FOR NATURE
        </span>
        <h1>Build a Greener Network Together.</h1>
        <p>
          Join our service partner ecosystem and contribute your
          professional capabilities to responsible tree relocation,
          maintenance and environmental conservation projects.
        </p>
        <a href="#partner-registration" className="partners-hero-button">
          Become a Service Partner
        </a>
      </section>

      <section className="partner-benefits">
        <div>
          <Building2 size={30} />
          <h3>Grow Your Network</h3>
          <p>Connect with individuals, organisations and project teams.</p>
        </div>
        <div>
          <BriefcaseBusiness size={30} />
          <h3>Project Opportunities</h3>
          <p>Showcase your services and operational capabilities.</p>
        </div>
        <div>
          <ShieldCheck size={30} />
          <h3>Verified Ecosystem</h3>
          <p>Build trust through professional verification.</p>
        </div>
      </section>

      <section className="partner-categories">
        <div className="partner-section-heading">
          <span>OUR PARTNER ECOSYSTEM</span>
          <h2>Who Can Become a Partner?</h2>
          <p>
            We welcome capable organisations and service providers
            across the tree conservation value chain.
          </p>
        </div>

        <div className="partner-category-grid">
          {partnerCategories.slice(0, 6).map((category) => (
            <article className="partner-category-card" key={category}>
              <div className="partner-category-icon">
                <TreePine size={25} />
              </div>
              <h3>{category}</h3>
              <p>
                Contribute services and resources to responsible
                tree-care and conservation projects.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="partner-registration-section" id="partner-registration">
        <div className="partner-section-heading">
          <span>JOIN OUR ECOSYSTEM</span>
          <h2>Service Partner Registration</h2>
          <p>
            Tell us about your organisation and the services
            you can provide.
          </p>
        </div>

        {submitted ? (
          <div className="partner-success">
            <ShieldCheck size={48} />
            <h2>Thank You for Your Interest!</h2>
            <p>
              Your demonstration registration is complete locally.
              It has not been sent to our team or stored on a server.
            </p>
            <button onClick={() => setSubmitted(false)}>
              Register Another Partner
            </button>
            <Link href="/">Return Home</Link>
          </div>
        ) : (
          <form className="partner-form" onSubmit={handleSubmit}>
            <div className="partner-form-heading">
              <Building2 size={22} />
              <h3>Organisation Information</h3>
            </div>

            <label>
              Company / Organisation name *
              <input
                name="company"
                value={form.company}
                onChange={updateField}
                placeholder="Enter registered organisation name"
                required
              />
            </label>

            <label>
              Service category *
              <select
                name="category"
                value={form.category}
                onChange={updateField}
                required
              >
                <option value="">Select your service category</option>
                {partnerCategories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </label>

            <label>
              Registration details
              <input
                name="registration"
                value={form.registration}
                onChange={updateField}
                placeholder="Company registration / GSTIN, if applicable"
              />
            </label>

            <label>
              Years of experience *
              <select
                name="experience"
                value={form.experience}
                onChange={updateField}
                required
              >
                <option value="">Select experience</option>
                <option>Less than 1 year</option>
                <option>1–3 years</option>
                <option>4–7 years</option>
                <option>8–12 years</option>
                <option>13–20 years</option>
                <option>More than 20 years</option>
              </select>
            </label>

            <div className="partner-form-heading">
              <MapPin size={22} />
              <h3>Service Coverage</h3>
            </div>

            <label>
              Registered office location *
              <input
                name="location"
                value={form.location}
                onChange={updateField}
                placeholder="City, District, State"
                required
              />
            </label>

            <label>
              Operating service areas *
              <textarea
                name="serviceArea"
                value={form.serviceArea}
                onChange={updateField}
                placeholder="List the cities, districts or states you serve."
                rows={3}
                required
              />
            </label>

            <label>
              Services and equipment available *
              <textarea
                name="services"
                value={form.services}
                onChange={updateField}
                placeholder="Describe your services, machinery, vehicles, equipment and capabilities."
                rows={4}
                required
              />
            </label>

            <label>
              Additional organisation details
              <textarea
                name="description"
                value={form.description}
                onChange={updateField}
                placeholder="Previous projects, specialisations, safety practices and other relevant information."
                rows={4}
              />
            </label>

            <div className="partner-form-heading">
              <BriefcaseBusiness size={22} />
              <h3>Contact Information</h3>
            </div>

            <label>
              Authorised contact person *
              <input
                name="contact"
                value={form.contact}
                onChange={updateField}
                placeholder="Full name"
                required
              />
            </label>

            <label>
              Mobile number *
              <input
                type="tel"
                name="mobile"
                value={form.mobile}
                onChange={updateField}
                placeholder="10-digit mobile number"
                pattern="[0-9]{10}"
                maxLength={10}
                required
              />
            </label>

            <label>
              Business email *
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={updateField}
                placeholder="Enter business email"
                required
              />
            </label>

            <label>
              Website (optional)
              <input
                type="url"
                name="website"
                value={form.website}
                onChange={updateField}
                placeholder="https://example.com"
              />
            </label>

            <p className="partner-privacy">
              Partner applications must be reviewed before public
              listing or project assignment. Registration does not
              automatically establish verification or approval.
            </p>

            <button type="submit" className="partner-submit">
              Submit Partner Registration <Send size={18} />
            </button>
          </form>
        )}
      </section>

      <footer className="partners-footer">
        VRIKSHAMITRA · Give Trees a Second Life.
      </footer>
    </main>
  );
}
