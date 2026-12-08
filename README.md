# VLIZ Marine Linked Data Portal & Radical Transparency Reference Webserver

A production-grade, static Linked Open Data (LOD) Marine Science Data Portal and reference implementation of **Radical Transparency (RT)** as designed by Marc Portier (VLIZ Open Science) and the 10 Linkset Usage Patterns (LSUP).

This webserver demonstrates how scientific publishers can provide rich, human-friendly data catalogue browsing alongside standards-compliant machine-actionable web linking (RFC 8288), profile declarations (RFC 6906), linksets (RFC 9264), API catalogs (RFC 9727), DCAT-3 metadata, FAIR Signposting, and robust content negotiation.

---

## 🚀 Quick Start

### Prerequisites
* [Node.js](https://nodejs.org/) (v18+) or [Bun](https://bun.sh/) (v1.1+)
* [Docker](https://www.docker.com/) and [Docker Compose](https://docs.docker.com/compose/)

### 1. Build and Generate Assets
Generate the complete static portal assets, physical data payloads, DCAT catalogue, OpenAPI explorer, and RFC 9264 linksets:
```bash
# Install dependencies
bun install

# Run static generator (populates /dist and /docs/compliance)
bun run generate
```

### 2. Run the Dockerized Server Stack
Spin up the dual-container stack:
```bash
docker compose up --build -d
```

The stack exposes two independent webservers:
* 🟢 **Reference Implementation (Port 8080)**: 👉 **[http://localhost:8080](http://localhost:8080)** (100% RT-P01..09 Compliant Gold Standard)
* 🟡 **Gapped Simulation Server (Port 8081)**: 👉 **[http://localhost:8081](http://localhost:8081)** (Simulated legacy/flawed repository)
* 📊 **Interactive Gap Audit Dashboard**: 👉 **[http://localhost:8080/audit.html](http://localhost:8080/audit.html)** or **`/compliance.json`**

---

## 📦 Hosted Marine Resources & Data Payloads

The webserver takes over real-world marine entities from Flanders Marine Institute (VLIZ), LifeWatch, EurOBIS, and Pensoft, elevating them into 100% compliant Radical Transparency resources with real downloadable data payloads:

| Resource | Category | Formats & Payloads | Upstream URI |
| :--- | :--- | :--- | :--- |
| **ARMS-MBON Metagenomic 18S Observations** | Dataset | CSV, GeoJSON, RO-Crate ZIP, Turtle, JSON-LD | [marineinfo.org/id/dataset/8617](https://marineinfo.org/id/dataset/8617) |
| **ARMS 2018 Ecological Baseline** | Dataset | CSV (Sampling Matrix), Turtle, JSON-LD | [marineinfo.org/id/dataset/6405](https://marineinfo.org/id/dataset/6405) |
| **Belgian North Sea Sensor & Buoy Series** | Dataset | CSV, Streaming JSON telemetry, Turtle | [lifewatch.be/data/north-sea-buoys](https://lifewatch.be/data/north-sea-buoys) |
| **EurOBIS Species Occurrences** | Dataset | GeoJSON (Points), DwC-A ZIP, Turtle | [eurobis.org](https://www.eurobis.org/) |
| **Flanders Marine Institute (VLIZ)** | Institute | Organization profile, Turtle, JSON-LD, RDF/XML | [marineinfo.org/id/institute/36](https://marineinfo.org/id/institute/36) |
| **RO-Crate Biodiversity Publishing Paper** | Publication | PDF Full Text, DOI, Turtle, JSON-LD | [doi.org/10.3897/biss.6.94630](https://doi.org/10.3897/biss.6.94630) |
| **MAREGRAPH Research Initiative** | Project | Project roadmap, Dataset parts, Turtle | [marineinfo.org/id/project/5484](https://marineinfo.org/id/project/5484) |
| **Macrobenthos North Sea (Dataset 90)** | Dataset | Series (10.14284/90), Releases (v1.0, v2.0, v2.1), CSV Payloads, History Archive | [marineinfo.org/id/dataset/90](https://marineinfo.org/id/dataset/90) |
| **MarineInfo Subsetting API** | API | OpenAPI 3.0, Swagger UI, JSON responses | [marineinfo.org/api](https://marineinfo.org/api) |
| **Research Staff (Marc, Katrina, Cedric, Laurian, Joanna)** | People | Researcher profiles, ORCIDs, Turtle, Linksets | [orcid.org/0000-0002-9648-6484](https://orcid.org/0000-0002-9648-6484) |

---

## 🌐 Radical Transparency & Web Architecture

### 1. HTTP Link Headers (RFC 8288 & FAIR Signposting)
Every HTTP response carries typed link headers:
```http
Link: <https://schema.org/Dataset>; rel="profile"
Link: <https://www.w3.org/TR/vocab-dcat/>; rel="profile"
Link: <http://localhost:8080/rdf/resource-arms-mbon.ttl>; rel="describedby"; type="text/turtle"
Link: <http://localhost:8080/rdf/resource-arms-mbon.jsonld>; rel="describedby"; type="application/ld+json"
Link: <http://localhost:8080/linksets/resource-arms-mbon.linkset.json>; rel="linkset"; type="application/linkset+json"
Link: <http://localhost:8080/data/arms-mbon-18s.csv>; rel="item"; type="text/csv"
Link: <http://localhost:8080/catalog/>; rel="collection"
```

### 2. Standalone Linksets (RFC 9264 `application/linkset+json`)
Machine-readable JSON linkset documents are served at `/linksets/:id.linkset.json` detailing anchors, profiles, descriptions, distributions, and citations.

### 3. Subsetting API & API Catalog (RFC 9727)
- **`/.well-known/api-catalog`**: Declares API anchors, OpenAPI 3.0 schema (`service-desc`), and documentation (`service-doc`).
- **Interactive Swagger UI**: Hosted at `/api/docs/` with live query testing against `/api/v1/observations`.

### 4. W3C DCAT-3 Catalogue
- **HTML Catalogue**: `/catalog/`
- **Turtle Serialization**: `/catalog/dcat.ttl`
- **JSON-LD Serialization**: `/catalog/dcat.jsonld`

### 5. Content Negotiation (RFC 9110 / HTTP 303)
Persistent resource URIs (`/resource/:id`) negotiate representations dynamically:
- `Accept: text/turtle` ➔ `303 See Other` to `/rdf/:id.ttl`
- `Accept: application/ld+json` ➔ `303 See Other` to `/rdf/:id.jsonld`
- `Accept: text/html` ➔ `303 See Other` to corresponding HTML page (`/datasets/:id.html`, `/institutes/:id.html`, etc.)

### 6. Release Linking & Version Navigation (RT-P09 / RFC 5829)
Conceptual dataset series and semantic profile evolutions are linked to immutable snapshots via RFC 5829 relations:
- `rel="latest-version"`: Points from series PID to the latest authoritative release (`/id/dataset/dataset-90/v2.1`).
- `rel="predecessor-version"`: Sequential reverse navigation through release snapshots (`v2.1` ➔ `v2.0` ➔ `v1.0`).
- `rel="version-history"`: Links to release history archive and standalone RFC 9264 JSON history linkset (`/id/dataset/dataset-90/history`).
- **Behavior A Direct Resolution**: Series DOI (`/doi/10.14284/90`) resolves directly via 303 to latest authoritative CSV payload (`/data/dataset-90-v2.1.csv`) signposted with Release DOI `rel="cite-as"` and Series DOI `rel="collection"`.

---

## 📂 Site Topology & Project Structure

```
├── dist/                          # Generated static assets served by Nginx
│   ├── .well-known/               # RFC 9727 api-catalog & resource maps
│   ├── api/                       # OpenAPI 3.0 schema, mock responses, Swagger UI
│   ├── catalog/                   # DCAT-3 catalog (HTML, TTL, JSON-LD)
│   ├── data/                      # Physical CSV, GeoJSON, RO-Crate ZIP, PDF files
│   ├── datasets/                  # Dataset detail pages with live previews
│   ├── institutes/                # Organization profiles
│   ├── publications/              # Scholarly article pages with PDF downloads
│   ├── projects/                  # Research project pages
│   ├── people/                    # Researcher profiles with ORCID badges
│   ├── rdf/                       # Direct RDF serializations (TTL, JSON-LD, RDF/XML)
│   ├── linksets/                  # RFC 9264 JSON Linkset files
│   ├── index.html                 # Data Portal homepage with search & filters
│   ├── sitemap.xml / robots.txt   # Sitemap protocol with ResourceSync rs:ln
│   ├── nginx-coneg.conf           # Dynamic Nginx content negotiation maps
│   └── nginx-headers.conf         # Dynamic Nginx RFC 8288 Link headers
├── docs/
│   ├── compliance/                # Audit & gap analysis notes for each taken-over entity
│   └── superpowers/               # Design specs and implementation plans
├── generator/                     # TypeScript build generator
├── Dockerfile                     # Multi-stage Bun build + Nginx static serving
├── docker-compose.yml             # Docker service definition
└── nginx.conf                     # Nginx server configuration with CORS & conneg
```

---

## 📋 Compliance & Gap Analysis Reports

Detailed audit documents are generated under [`docs/compliance/`](docs/compliance/) analyzing what was originally present at the real upstream sources versus the Radical Transparency enhancements delivered in this webserver:

1. [ARMS-MBON Metagenomic 18S Dataset (8617)](docs/compliance/arms-mbon-8617.md)
2. [Raw ARMS 2018 Ecological Baseline (6405)](docs/compliance/arms-2018-6405.md)
3. [LifeWatch North Sea Sensor Buoy Series](docs/compliance/north-sea-sensors.md)
4. [EurOBIS Marine Species Occurrences](docs/compliance/eurobis-occurrences.md)
5. [Flanders Marine Institute (VLIZ)](docs/compliance/vliz-institute-36.md)
6. [RO-Crate Biodiversity Publishing Article](docs/compliance/ro-crate-paper.md)
7. [MAREGRAPH Initiative](docs/compliance/maregraph-project-5484.md)
8. [MarineInfo Subsetting API](docs/compliance/marineinfo-api.md)
9. [Research Staff & ORCID Profiles](docs/compliance/orcid-researchers.md)
10. [Macrobenthos North Sea (Dataset 90)](docs/compliance/dataset-90.md)

---

---

## ⚖️ Dual-Container Testing Topology: Port 8080 vs. Port 8081

This repository builds and runs a **dual-container topology** in [`docker-compose.yml`](docker-compose.yml) designed for crawler development, semantic harvesting evaluation, and compliance testing:

1. **`lod-reference-webserver` (Port 8080)**: The **Gold Standard** reference implementation (100% compliant with EOSC RT-P01 through RT-P09).
2. **`lod-gapped-webserver` (Port 8081)**: The **Simulated Gapped Repository** exhibiting deliberate, real-world semantic defects across catalog entities.

```
                   ┌────────────────────────────────────────┐
                   │          docker compose stack          │
                   └────────────────────────────────────────┘
                               /                 \
                              /                   \
        Port 8080            /                     \            Port 8081
   ┌─────────────────────────────┐             ┌─────────────────────────────┐
   │ lod-reference-webserver     │             │ lod-gapped-webserver        │
   │ (100% RT-P01..08 Compliant) │             │ (Simulated Gaps & Lacks)    │
   ├─────────────────────────────┤             ├─────────────────────────────┤
   │ • Full RFC 8288 Signposting │             │ • Missing Link headers      │
   │ • RFC 9264 JSON Linksets    │             │ • No 303 Conneg (HTML only) │
   │ • W3C DX-PROF Profiles      │             │ • Missing Profile mappings  │
   │ • RFC 9727 API Catalog      │             │ • No standalone Linksets    │
   │ • ResourceSync Sitemaps     │             │ • Missing cite-as on APIs   │
   └─────────────────────────────┘             └─────────────────────────────┘
```

### Resource Gap & Maturity Matrix

| Resource & Category | Port 8080 (Reference Server) | Port 8081 (Gapped Simulation) | Missing Patterns | Crawler Diagnostic |
| :--- | :--- | :--- | :--- | :--- |
| **`arms-mbon`** *(Dataset)* | 100% Full RT-P01..08 | **100% Full RT-P01..08** | *None* | Control baseline on both servers. |
| **`arms-2018`** *(Dataset)* | 303 Conneg + RDF + Linksets | **Legacy HTML Silo** | `RT-P01`, `RT-P03`, `RT-P04`, `RT-P08` | 404 on `.ttl`/`.jsonld`/`.linkset.json`, no 303 redirect, no Link headers. |
| **`north-sea-sensors`** *(Dataset)* | Full RFC 8288 Signposting | **Silent Server** | `RT-P01`, `RT-P03 (Headers)` | 303 conneg works, but **zero `Link:` response headers** emitted. |
| **`eurobis-occurrences`** *(Dataset)* | DX-PROF Profile Shapes | **Missing Profiles** | `RT-P01`, `RT-P02` | Omits `rel="profile"` headers and `schema:conformsTo` in RDF. |
| **`vliz`** *(Institute)* | Valid `.linkset.json` | **Missing Linkset** | `RT-P03 (Linkset)`, `RT-P08` | Advertises linkset in headers, but `/id/institute/vliz.linkset.json` returns **404**. |
| **`ro-crate-paper`** *(Publication)* | `Link: <PID>; rel="cite-as"` | **Unanchored Payload** | `RT-P04 (Cite-As)` | Download serves PDF without `rel="cite-as"` Link header. |
| **`marineinfo-api`** *(API Service)* | RFC 9727 API Catalog | **Orphan API Endpoint** | `RT-P05`, `RT-P06` | Omits `rel="cite-as"`, `rel="service-desc"`, and is unindexed in api-catalog. |
| **`maregraph`** *(Project)* | Modular `sitemap-index.xml` | **Flat Legacy Sitemap** | `RT-P07` | Omitted from modular sub-sitemaps; in flat `sitemap.xml` without `rs:ln`. |
| **`katrina`** *(Person)* | 2-Way Conneg Linkset | **Broken Inverse Selfs** | `RT-P03 (Inverse Bindings)` | Linkset omits reverse format anchor entries (`anchor: ...ttl`, `self: PID`). |
| **`dataset-90`** *(Dataset)* | Full RFC 5829 Lifecycle Links | **Unlinked Releases** | `RT-P09` | Omits `rel="latest-version"`, `rel="version-history"`, and 404 on history linkset. |

---

### Verifying Differences with `curl`

#### 1. Content Negotiation vs. Plain HTML Silo (`arms-2018`)
```bash
# On 8080 (Reference): Returns 303 See Other redirecting to arms-2018.ttl with Link headers
curl -I -H "Accept: text/turtle" http://localhost:8080/id/dataset/arms-2018

# On 8081 (Gapped): Returns 200 OK with text/html directly, ignoring Accept header
curl -I -H "Accept: text/turtle" http://localhost:8081/id/dataset/arms-2018

# On 8081 (Gapped): RDF serializations return 404 Not Found
curl -I http://localhost:8081/id/dataset/arms-2018.ttl
```

#### 2. HTTP Signposting vs. Silent Server (`north-sea-sensors`)
```bash
# On 8080 (Reference): Response includes full RFC 8288 Link headers (rel="describes", rel="profile", rel="linkset")
curl -I http://localhost:8080/id/dataset/north-sea-sensors.ttl

# On 8081 (Gapped): Returns 200 OK with text/turtle, but ZERO Link headers are emitted
curl -I http://localhost:8081/id/dataset/north-sea-sensors.ttl
```

#### 3. Working Linkset vs. Dead Linkset (`vliz`)
```bash
# On 8080 (Reference): Returns 200 OK with full RFC 9264 linkset document
curl -I http://localhost:8080/id/institute/vliz.linkset.json

# On 8081 (Gapped): Returns 404 Not Found (simulating broken advertised signpost)
curl -I http://localhost:8081/id/institute/vliz.linkset.json
```

#### 4. Profile Conformance Assertions (`eurobis-occurrences`)
```bash
# On 8080 (Reference): Output contains schema:conformsTo and dcterms:conformsTo
curl -s http://localhost:8080/id/dataset/eurobis-occurrences.ttl | grep conformsTo

# On 8081 (Gapped): Returns empty output (no profile conformance assertions in graph)
curl -s http://localhost:8081/id/dataset/eurobis-occurrences.ttl | grep conformsTo
```

#### 5. RT-P04 DOI Direct Payload Resolution & PID Uplink (`ro-crate-paper`)
```bash
# On 8080 (Reference): DOI resolves directly (303) to PDF payload, and PDF includes rel="cite-as" pointing to the DOI
curl -I http://localhost:8080/doi/10.3897/biss.6.94630
curl -I http://localhost:8080/data/ro-crate-paper.pdf

# On 8081 (Gapped): DOI forces redirect (303) to HTML landing page silo, and PDF serves without rel="cite-as" header
curl -I http://localhost:8081/doi/10.3897/biss.6.94630
curl -I http://localhost:8081/data/ro-crate-paper.pdf
```

#### 6. Hostwide API Catalog Registration (`marineinfo-api`)
```bash
# On 8080 (Reference): API endpoint is registered in RFC 9727 hostwide api-catalog
curl -s http://localhost:8080/.well-known/api-catalog | grep /api/v1/observations

# On 8081 (Gapped): Empty output (orphan API not registered in api-catalog)
curl -s http://localhost:8081/.well-known/api-catalog | grep /api/v1/observations
```

#### 7. Bidirectional vs. Unidirectional Linkset (`katrina`)
```bash
# On 8080 (Reference): Contains 5 anchor blocks (primary + reverse self bindings for .ttl, .jsonld, .html, .rdf)
curl -s http://localhost:8080/id/person/katrina.linkset.json

# On 8081 (Gapped): Contains only 1 anchor block (missing reverse self anchors)
curl -s http://localhost:8081/id/person/katrina.linkset.json
```

---

## 📚 References & Standards

* **IANA Link Relations Registry**: [https://www.iana.org/assignments/link-relations](https://www.iana.org/assignments/link-relations)
* **Radical Transparency Position Paper**: [https://open-science.vliz.be/papers/2026-radical-transparency-position/2026-radical-transparency-position.pdf](https://open-science.vliz.be/papers/2026-radical-transparency-position/2026-radical-transparency-position.pdf)
* **Radical Transparency Linkset Usage Patterns (ReSpec)**: [https://radical-transparency-net.github.io/spec-linkset-usage-patterns/](https://radical-transparency-net.github.io/spec-linkset-usage-patterns/)
* **Radical Transparency Spec Repository (GitHub)**: [https://github.com/radical-transparency-net/spec-linkset-usage-patterns](https://github.com/radical-transparency-net/spec-linkset-usage-patterns)
* **Radical Transparency WebLink Vocabulary (`rtwl:`)**: [https://radical-transparency.net/semantic-assets/weblink/](https://radical-transparency.net/semantic-assets/weblink/)
* **RFC 8288** — Web Linking
* **RFC 9264** — Linkset: Media Types and a Link Relation Type for Link Sets
* **RFC 9727** — The API Catalog Link Relation Type
* **RFC 6906** — The 'profile' Link Relation Type

