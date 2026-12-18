
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  TreePine,
  Leaf,
  Award,
  MapPin,
  BriefcaseBusiness,
  Send,
} from "lucide-react";

const expertRoles = [
  "Certified Arborist",
  "Horticulturist",
  "Tree Transplant Specialist",
  "Environmental Consultant",
  "Soil Scientist",
  "Forestry Professional",
  "Tree Care Specialist",
  "Other",
];

export default function ExpertsPage() {
  const [form, setForm] = useState({
    name: "",
    role: "",
    qualification: "",
    experience: "",
    location: "",
    mobile: "",
    email: "",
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
    <main className="experts-page">
      <header className="experts-header">
        <Link href="/" className="back-link">
          <ArrowLeft size={18} /> Back to Home
        </Link>
        <div className="experts-brand">
          <TreePine size={28} />
          <strong>VRIKSHAMITRA</strong>
        </div>
      </header>

      <section className="experts-hero">
        <span className="experts-eyebrow">
          <Leaf size={16} /> KNOWLEDGE PROTECTS NATURE
        </span>
        <h1>Expertise That Helps Trees Thrive.</h1>
        <p>
          Join India's growing network of tree-care and environmental
          professionals. Bring your knowledge, experience and skills
          to meaningful conservation projects.
        </p>
      </section>

      <section className="expert-roles">
        <div className="expert-section-heading">
          <span>OUR PROFESSIONAL NETWORK</span>
          <h2>Who Can Join?</h2>
          <p>
            We welcome qualified professionals from different areas
            of tree care and environmental conservation.
          </p>
        </div>

        <div className="expert-role-grid">
          {expertRoles.slice(0, 6).map((role) => (
            <article className="expert-role-card" key={role}>
              <div className="expert-role-icon">
                <TreePine size={25} />
              </div>
              <h3>{role}</h3>
              <p>
                Contribute professional knowledge to responsible
                tree assessment and conservation.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="expert-join-section" id="expert-registration">
        <div className="expert-section-heading">
          <span>JOIN OUR NETWORK</span>
          <h2>Professional Registration</h2>
          <p>
            Share your professional details. Our team can review
            your application once the verification system is connected.
          </p>
        </div>

        {submitted ? (
          <div className="expert-success">
            <Award size={48} />
            <h2>Thank You for Joining Us!</h2>
            <p>
              Your demonstration registration is complete locally.
              It has not been transmitted or saved to a server.
            </p>
            <button onClick={() => setSubmitted(false)}>
              Register Another Expert
            </button>
            <Link href="/">Return Home</Link>
          </div>
        ) : (
          <form className="expert-form" onSubmit={handleSubmit}>
            <div className="expert-form-heading">
              <BriefcaseBusiness size={22} />
              <h3>Professional Information</h3>
            </div>

            <label>
              Full name *
              <input
                name="name"
                value={form.name}
                onChange={updateField}
                placeholder="Enter your full name"
                required
              />
            </label>

            <label>
              Professional category *
              <select
                name="role"
                value={form.role}
                onChange={updateField}
                required
              >
                <option value="">Select your expertise</option>
                {expertRoles.map((role) => (
                  <option key={role}>{role}</option>
                ))}
              </select>
            </label>

            <label>
              Qualification / Certification *
              <input
                name="qualification"
                value={form.qualification}
                onChange={updateField}
                placeholder="Degree, diploma or certification"
                required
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
                <option>Fresher</option>
                <option>1–3 years</option>
                <option>4–7 years</option>
                <option>8–12 years</option>
                <option>13–20 years</option>
                <option>More than 20 years</option>
              </select>
            </label>

            <div className="expert-form-heading">
              <MapPin size={22} />
              <h3>Service Area</h3>
            </div>

            <label>
              City / State / Service locations *
              <input
                name="location"
                value={form.location}
                onChange={updateField}
                placeholder="Where can you provide services?"
                required
              />
            </label>

            <label>
              Services offered *
              <textarea
                name="services"
                value={form.services}
                onChange={updateField}
                placeholder="Tree assessment, health inspection, relocation planning..."
                rows={4}
                required
              />
            </label>

            <label>
              Additional professional details
              <textarea
                name="description"
                value={form.description}
                onChange={updateField}
                placeholder="Describe your experience, projects or areas of specialization."
                rows={4}
              />
            </label>

            <div className="expert-form-heading">
              <BriefcaseBusiness size={22} />
              <h3>Contact Information</h3>
            </div>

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
              Email address *
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={updateField}
                placeholder="Enter your email"
                required
              />
            </label>

            <p className="expert-privacy">
              Professional applications should be verified before
              experts are publicly listed or assigned to projects.
            </p>

            <button type="submit" className="expert-submit">
              Submit Professional Registration <Send size={18} />
            </button>
          </form>
        )}
      </section>

      <footer className="experts-footer">
        VRIKSHAMITRA · Give Trees a Second Life.
      </footer>
    </main>
  );
}
