
'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Search, Layers3 } from 'lucide-react';
import { categories, projects } from '@/data/projects';

export default function Home() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Tous');

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('fr');

    return projects.filter((project) => {
      const matchesCategory =
        activeCategory === 'Tous' ||
        project.category === activeCategory;

      const matchesQuery =
        !normalizedQuery ||
        `${project.name} ${project.description} ${project.category}`
          .toLocaleLowerCase('fr')
          .includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [query, activeCategory]);

  return (
    <main>
      <header className="topbar">
        <Link className="brand" href="/" aria-label="MMI Hub, accueil">
          <span className="brand-mark">M</span>
          <span className="brand-name">
            MMI<span>HUB</span>
          </span>
        </Link>

        <span className="topbar-note">
          L&apos;espace des projets MMI
        </span>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            LE PORTAIL DE LA PROMO
          </span>

          <h1>
            Tous vos sites.
            <br />
            <span>Un seul endroit.</span>
          </h1>

          <p>
            Retrouvez en quelques secondes les sites, outils et projets
            créés par les étudiants MMI.
          </p>
        </div>

        <div className="hero-symbol" aria-hidden="true">
          <div className="symbol-square">
            <span>M</span>
            <i />
          </div>
          <div className="symbol-caption">MMI · HUB</div>
        </div>
      </section>

      <section className="catalog" aria-label="Catalogue des sites">
        <div className="section-heading">
          <div>
            <span className="section-kicker">À EXPLORER</span>
            <h2>
              Les projets <span>de la promo</span>
            </h2>
          </div>

          <span className="project-count">
            {filteredProjects.length} site
            {filteredProjects.length > 1 ? 's' : ''}
          </span>
        </div>

        <div className="toolbar">
          <label className="search-box">
            <Search size={18} aria-hidden="true" />

            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Rechercher un site..."
              aria-label="Rechercher un site"
            />

            {query && (
              <button
                className="clear-search"
                onClick={() => setQuery('')}
                aria-label="Effacer la recherche"
              >
                ×
              </button>
            )}
          </label>

          <div className="filters" aria-label="Filtrer par catégorie">
            {categories.map((category) => (
              <button
                key={category}
                className={`filter-chip ${
                  activeCategory === category ? 'active' : ''
                }`}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="project-grid">
            {filteredProjects.map((project) => (
              <a
                className="project-card"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                key={project.id}
              >
                <div className="card-top">
                  <div className="project-icon">
                    {project.icon ? (
                      <Image
                        src={project.icon}
                        alt=""
                        width={48}
                        height={48}
                      />
                    ) : (
                      <span>{project.initials}</span>
                    )}
                  </div>

                  <span className="category-tag">
                    {project.category}
                  </span>
                </div>

                <div className="card-content">
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                </div>

                <div className="card-link">
                  <span>Visiter le site</span>
                  <ArrowUpRight size={17} />
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Layers3 size={25} />

            <h3>Aucun site trouvé</h3>

            <p>
              Essaie avec un autre nom ou une autre catégorie.
            </p>

            <button
              onClick={() => {
                setQuery('');
                setActiveCategory('Tous');
              }}
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}
      </section>

      <footer className="footer">
        <Link className="footer-brand" href="/">
          <span className="footer-mark">M</span>
          MMI HUB
        </Link>

        <span>
          Un point d&apos;entrée pour tous les projets de la promo.
        </span>

        <span className="footer-year">
          MMI · {new Date().getFullYear()}
        </span>
      </footer>
    </main>
  );
}
