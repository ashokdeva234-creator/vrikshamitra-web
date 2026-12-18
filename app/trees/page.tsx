
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  TreePine,
  Search,
  MapPin,
  Leaf,
  ArrowLeft,
  Filter,
} from "lucide-react";

const trees = [
  {
    id: 1,
    name: "Banyan Tree",
    species: "Ficus benghalensis",
    location: "Demonstration listing",
    reason: "Development activity",
    status: "Under Assessment",
    category: "Large Tree",
  },
  {
    id: 2,
    name: "Neem Tree",
    species: "Azadirachta indica",
    location: "Demonstration listing",
    reason: "Site redevelopment",
    status: "Open for Assessment",
    category: "Medium Tree",
  },
  {
    id: 3,
    name: "Mango Tree",
    species: "Mangifera indica",
    location: "Demonstration listing",
    reason: "Land-use change",
    status: "Under Assessment",
    category: "Fruit Tree",
  },
  {
    id: 4,
    name: "Peepal Tree",
    species: "Ficus religiosa",
    location: "Demonstration listing",
    reason: "Infrastructure project",
    status: "Open for Assessment",
    category: "Large Tree",
  },
];

export default function DiscoverTrees() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filteredTrees = useMemo(() => {
    return trees.filter((tree) => {
      const matchesSearch =
        `${tree.name} ${tree.species} ${tree.location}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesStatus =
        status === "All" || tree.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [search, status]);

  return (
    <main className="trees-page">
      <header className="trees-header">
        <Link href="/" className="brand">
          <TreePine size={32} />
          VRIKSHAMITRA
        </Link>

        <Link href="/" className="back-link">
          <ArrowLeft size={17} /> Home
        </Link>
      </header>

      <section className="trees-hero">
        <span className="eyebrow">
          <Leaf size={16} /> EXPLORE THE GREEN NETWORK
        </span>

        <h1>Discover Trees</h1>

        <p>
          Explore tree conservation opportunities and
          discover how you can help give trees a second life.
        </p>
      </section>

      <section className="tree-search-section">
        <div className="tree-search-box">
          <Search size={21} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by tree name or species..."
            aria-label="Search trees"
          />
        </div>

        <div className="tree-filter">
          <Filter size={19} />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="All">All statuses</option>
            <option value="Open for Assessment">
              Open for Assessment
            </option>
            <option value="Under Assessment">
              Under Assessment
            </option>
          </select>
        </div>
      </section>

      <section className="tree-results">
        <div className="tree-results-heading">
          <div>
            <h2>Explore Tree Listings</h2>
            <p>Demonstration data for the platform preview.</p>
          </div>
          <span>{filteredTrees.length} results</span>
        </div>

        {filteredTrees.length > 0 ? (
          <div className="tree-grid">
            {filteredTrees.map((tree) => (
              <article className="tree-card" key={tree.id}>
                <div className="tree-card-art">
                  <TreePine size={76} strokeWidth={1.1} />
                  <span>{tree.category}</span>
                </div>

                <div className="tree-card-content">
                  <span className="tree-status">
                    {tree.status}
                  </span>

                  <h3>{tree.name}</h3>
                  <p className="tree-species">{tree.species}</p>

                  <p className="tree-detail">
                    <MapPin size={16} />
                    {tree.location}
                  </p>

                  <p className="tree-detail">
                    <Leaf size={16} />
                    {tree.reason}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="tree-empty">
            <TreePine size={48} />
            <h3>No trees found</h3>
            <p>Try another search or change your filter.</p>
            <button
              onClick={() => {
                setSearch("");
                setStatus("All");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      <footer className="footer">
        <Link href="/" className="brand">
          <TreePine size={25} />
          VRIKSHAMITRA
        </Link>
        <p>Give Trees a Second Life. © 2026</p>
      </footer>
    </main>
  );
                }
