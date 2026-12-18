
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  TreePine,
  MapPin,
  Camera,
  Send,
  Leaf,
} from "lucide-react";

export default function ReportTreePage() {
  const [form, setForm] = useState({
    species: "",
    quantity: "1",
    location: "",
    reason: "",
    description: "",
    contactName: "",
    mobile: "",
    email: "",
  });

  const [photos, setPhotos] = useState<FileList | null>(null);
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
    <main className="report-page">
      <header className="report-header">
        <Link href="/" className="back-link">
          <ArrowLeft size={18} /> Back to Home
        </Link>
        <div className="report-brand">
          <TreePine size={28} />
          <strong>VRIKSHAMITRA</strong>
        </div>
      </header>

      <section className="report-hero">
        <span className="report-eyebrow">
          <Leaf size={16} /> PROTECT. PRESERVE. RELOCATE.
        </span>
        <h1>Give a Tree a Second Chance.</h1>
        <p>
          Know a tree that needs attention? Share its details with
          VRIKSHAMITRA and help us explore responsible conservation options.
        </p>
      </section>

      {submitted ? (
        <section className="report-success">
          <TreePine size={48} />
          <h2>Thank You for Caring!</h2>
          <p>
            Your demonstration submission has been completed locally.
            It has not been sent or saved to our server yet.
          </p>
          <button onClick={() => setSubmitted(false)}>
            Submit Another Report
          </button>
          <Link href="/">Return Home</Link>
        </section>
      ) : (
        <form className="report-form" onSubmit={handleSubmit}>
          <div className="form-heading">
            <h2>Tree Information</h2>
            <p>Tell us about the tree or trees.</p>
          </div>

          <label>
            Tree species / Name *
            <input
              name="species"
              value={form.species}
              onChange={updateField}
              placeholder="e.g. Banyan, Neem, Mango"
              required
            />
          </label>

          <div className="report-form-row">
            <label>
              Number of trees *
              <input
                type="number"
                name="quantity"
                min="1"
                value={form.quantity}
                onChange={updateField}
                required
              />
            </label>

            <label>
              Current location *
              <input
                name="location"
                value={form.location}
                onChange={updateField}
                placeholder="City, District, State"
                required
              />
            </label>
          </div>

          <label>
            Why does the tree need attention? *
            <select
              name="reason"
              value={form.reason}
              onChange={updateField}
              required
            >
              <option value="">Select a reason</option>
              <option value="Construction or development">
                Construction or development
              </option>
              <option value="Road expansion">Road expansion</option>
              <option value="Infrastructure work">Infrastructure work</option>
              <option value="Tree at risk">Tree at risk</option>
              <option value="Conservation initiative">
                Conservation initiative
              </option>
              <option value="Other">Other</option>
            </select>
          </label>

          <label>
            Additional details
            <textarea
              name="description"
              value={form.description}
              onChange={updateField}
              placeholder="Describe the tree, its surroundings, access conditions or any known deadlines..."
              rows={5}
            />
          </label>

          <div className="form-divider" />

          <div className="form-heading">
            <h2>
              <Camera size={21} /> Tree Photographs
            </h2>
            <p>Upload photographs to help with an initial review.</p>
          </div>

          <label className="photo-upload">
            <Camera size={30} />
            <strong>Choose Tree Photographs</strong>
            <span>JPG, PNG or other supported image files</span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={(event) => setPhotos(event.target.files)}
            />
            {photos && (
              <span>{photos.length} photo(s) selected</span>
            )}
          </label>

          <div className="form-divider" />

          <div className="form-heading">
            <h2>Reporter Information</h2>
            <p>How can our team contact you?</p>
          </div>

          <label>
            Your name *
            <input
              name="contactName"
              value={form.contactName}
              onChange={updateField}
              placeholder="Enter your name"
              required
            />
          </label>

          <div className="report-form-row">
            <label>
              Mobile number *
              <input
                type="tel"
                name="mobile"
                value={form.mobile}
                onChange={updateField}
                placeholder="Enter mobile number"
                pattern="[0-9]{10}"
                maxLength={10}
                required
              />
            </label>

            <label>
              Email address
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={updateField}
                placeholder="Enter email address"
              />
            </label>
          </div>

          <p className="report-privacy">
            Your information should be handled securely. Exact private
            property locations and personal contact details must not be
            publicly displayed.
          </p>

          <button className="report-submit" type="submit">
            Submit Tree Report <Send size={18} />
          </button>

          <p className="report-disclaimer">
            Submitting a report does not guarantee relocation or approval.
            Every tree requires appropriate expert assessment and permissions.
          </p>
        </form>
      )}

      <footer className="report-footer">
        VRIKSHAMITRA · Give Trees a Second Life.
      </footer>
    </main>
  );
}
