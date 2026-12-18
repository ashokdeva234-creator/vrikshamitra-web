
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  TreePine,
  Leaf,
  MapPin,
  Heart,
  Sprout,
} from "lucide-react";

const trees = [
  {
    name: "Banyan Tree",
    scientific: "Ficus benghalensis",
    location: "Demonstration location",
    description: "A magnificent native tree with a broad canopy.",
    icon: "🌳",
  },
  {
    name: "Neem Tree",
    scientific: "Azadirachta indica",
    location: "Demonstration location",
    description: "A valuable tree known for its ecological benefits.",
    icon: "🌿",
  },
  {
    name: "Peepal Tree",
    scientific: "Ficus religiosa",
    location: "Demonstration location",
    description: "An important tree for biodiversity and shade.",
    icon: "🍃",
  },
];

export default function AdoptTreePage() {
  const [selectedTree, setSelectedTree] = useState("");
  const [adoptionType, setAdoptionType] = useState("Individual");
  const [duration, setDuration] = useState("6 months");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="adopt-page">
      <header className="adopt-header">
        <Link href="/" className="back-link">
          <ArrowLeft size={18} /> Back to Home
        </Link>
        <div className="adopt-brand">
          <TreePine size={28} />
          <strong>VRIKSHAMITRA</strong>
        </div>
      </header>

      <section className="adopt-hero">
        <span className="adopt-eyebrow">
          <Heart size={16} /> GROW A GREENER TOMORROW
        </span>
        <h1>Adopt a Tree. Nurture a Future.</h1>
        <p>
          Every tree deserves care, protection and a chance to thrive.
          Become part of a growing community that takes responsibility
          for our green future.
        </p>
        <a href="#adoption-form" className="adopt-hero-button">
          Start Your Adoption Journey
        </a>
      </section>

      <section className="adopt-benefits">
        <div>
          <Sprout size={30} />
          <h3>Support Tree Care</h3>
          <p>Encourage responsible care and conservation.</p>
        </div>
        <div>
          <TreePine size={30} />
          <h3>Protect Nature</h3>
          <p>Help preserve valuable trees and green spaces.</p>
        </div>
        <div>
          <Heart size={30} />
          <h3>Make an Impact</h3>
          <p>Build a lasting connection with nature.</p>
        </div>
      </section>

      <section className="adopt-listings">
        <div className="adopt-section-heading">
          <span>EXPLORE OPPORTUNITIES</span>
          <h2>Trees Looking for Care</h2>
          <p>
            These are demonstration examples. Real adoption opportunities
            will appear after verified listings are connected.
          </p>
        </div>

        <div className="adopt-tree-grid">
          {trees.map((tree) => (
            <article className="adopt-tree-card" key={tree.name}>
              <div className="adopt-tree-art">
                <span>{tree.icon}</span>
              </div>
              <div className="adopt-tree-content">
                <h3>{tree.name}</h3>
                <em>{tree.scientific}</em>
                <p>{tree.description}</p>
                <div className="adopt-location">
                  <MapPin size={15} />
                  {tree.location}
                </div>
                <button
                  onClick={() => {
                    setSelectedTree(tree.name);
                    document.getElementById("adoption-form")?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }}
                >
                  Choose This Tree <Heart size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="adoption-form-section" id="adoption-form">
        <div className="adopt-section-heading">
          <span>TAKE THE FIRST STEP</span>
          <h2>Express Your Interest</h2>
          <p>
            Tell us how you would like to contribute to tree care.
          </p>
        </div>

        {submitted ? (
          <div className="adopt-success">
            <TreePine size={48} />
            <h2>Thank You, Tree Guardian!</h2>
            <p>
              Your demonstration request has been completed locally.
              It has not been sent to our team or saved to a server.
            </p>
            <button onClick={() => setSubmitted(false)}>
              Submit Another Request
            </button>
            <Link href="/">Return Home</Link>
          </div>
        ) : (
          <form className="adoption-form" onSubmit={handleSubmit}>
            <label>
              Select a tree *
              <select
                value={selectedTree}
                onChange={(event) => setSelectedTree(event.target.value)}
                required
              >
                <option value="">Choose a tree</option>
                {trees.map((tree) => (
                  <option key={tree.name} value={tree.name}>
                    {tree.name}
                  </option>
                ))}
                <option value="Any suitable tree">Any suitable tree</option>
              </select>
            </label>

            <label>
              Adoption type *
              <select
                value={adoptionType}
                onChange={(event) => setAdoptionType(event.target.value)}
              >
                <option>Individual</option>
                <option>Family</option>
                <option>Community</option>
                <option>School / College</option>
                <option>Business / Organisation</option>
                <option>NGO / CSR initiative</option>
              </select>
            </label>

            <label>
              Preferred care duration *
              <select
                value={duration}
                onChange={(event) => setDuration(event.target.value)}
              >
                <option>3 months</option>
                <option>6 months</option>
                <option>1 year</option>
                <option>Long-term commitment</option>
              </select>
            </label>

            <label>
              Your name *
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter your name"
                required
              />
            </label>

            <label>
              Mobile number *
              <input
                type="tel"
                value={mobile}
                onChange={(event) => setMobile(event.target.value)}
                placeholder="10-digit mobile number"
                pattern="[0-9]{10}"
                maxLength={10}
                required
              />
            </label>

            <label>
              Email address
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email"
              />
            </label>

            <label>
              Tell us about your interest
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="How would you like to care for this tree?"
                rows={4}
              />
            </label>

            <button type="submit" className="adoption-submit">
              Submit Adoption Interest <Heart size={18} />
            </button>

            <p className="adopt-disclaimer">
              This is an expression of interest, not a confirmed adoption.
              Adoption arrangements, permissions and care responsibilities
              must be reviewed and agreed upon before confirmation.
            </p>
          </form>
        )}
      </section>

      <footer className="adopt-footer">
        VRIKSHAMITRA · Give Trees a Second Life.
      </footer>
    </main>
  );
          }
