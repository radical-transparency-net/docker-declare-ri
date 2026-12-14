import { describe, it, expect } from "bun:test";
import fs from "fs";
import path from "path";
import { RESOURCES } from "../generator/resources";
import { PROFILES } from "../generator/profiles";
import { getEntityTypeSlug, getEntityNameSlug } from "../generator/types";

describe("Static Generator Output & Nginx Conneg Configuration", () => {
  const distDir = path.resolve(process.cwd(), "dist");

  it("co-locates all format variants (.html, .ttl, .jsonld, .rdf, .linkset.json) in dist/id/{type}/", () => {
    for (const res of RESOURCES) {
      const typeSlug = getEntityTypeSlug(res);
      const nameSlug = getEntityNameSlug(res);
      const baseDir = path.join(distDir, "id", typeSlug);

      expect(fs.existsSync(path.join(baseDir, `${nameSlug}.html`))).toBe(true);
      expect(fs.existsSync(path.join(baseDir, `${nameSlug}.ttl`))).toBe(true);
      expect(fs.existsSync(path.join(baseDir, `${nameSlug}.jsonld`))).toBe(true);
      expect(fs.existsSync(path.join(baseDir, `${nameSlug}.rdf`))).toBe(true);
      expect(fs.existsSync(path.join(baseDir, `${nameSlug}.linkset.json`))).toBe(true);
      expect(fs.existsSync(path.join(baseDir, `${nameSlug}.linkset`))).toBe(true);
    }
  });

  it("co-locates profiles under dist/id/profile/ and registry at dist/id/profiles/index.html", () => {
    expect(fs.existsSync(path.join(distDir, "id", "profiles", "index.html"))).toBe(true);

    for (const prof of PROFILES) {
      const baseDir = path.join(distDir, "id", "profile");
      expect(fs.existsSync(path.join(baseDir, `${prof.id}.html`))).toBe(true);
      expect(fs.existsSync(path.join(baseDir, `${prof.id}.ttl`))).toBe(true);
      expect(fs.existsSync(path.join(baseDir, `${prof.id}.jsonld`))).toBe(true);
      expect(fs.existsSync(path.join(baseDir, `${prof.id}.linkset.json`))).toBe(true);
      expect(fs.existsSync(path.join(baseDir, `${prof.id}.linkset`))).toBe(true);
    }
  });

  it("generates valid nginx-coneg.conf with conneg suffixes and default ttl", () => {
    const conegPath = path.join(distDir, "nginx-coneg.conf");
    expect(fs.existsSync(conegPath)).toBe(true);

    const conegContent = fs.readFileSync(conegPath, "utf-8");
    expect(conegContent).toContain("map $http_accept $conneg_suffix");
    expect(conegContent).toContain("default                          ttl;");
    expect(conegContent).toContain('"~text/html"                     html;');
    expect(conegContent).toContain('"~text/turtle"                   ttl;');
    expect(conegContent).toContain('"~application/ld\\+json"          jsonld;');
    expect(conegContent).toContain('"~application/rdf\\+xml"          rdf;');
    expect(conegContent).toContain('"~application/linkset\\+json"     linkset.json;');
    expect(conegContent).toContain('"~application/linkset"            linkset;');
    expect(conegContent.indexOf('linkset.json;')).toBeLessThan(conegContent.indexOf('"~application/linkset"'));
  });

  it("generates valid nginx-headers.conf with RFC 8288 Link headers for /id/ paths", () => {
    const headersPath = path.join(distDir, "nginx-headers.conf");
    expect(fs.existsSync(headersPath)).toBe(true);

    const headersContent = fs.readFileSync(headersPath, "utf-8");
    expect(headersContent).toContain("location = /id/dataset/arms-mbon.html");
    expect(headersContent).toContain("location = /id/dataset/arms-mbon.ttl");
    expect(headersContent).toContain("location = /id/dataset/arms-mbon.jsonld");
    expect(headersContent).toContain("location = /id/dataset/arms-mbon.rdf");
    expect(headersContent).toContain("location = /id/dataset/arms-mbon.linkset.json");
    expect(headersContent).toContain("location = /api/observations/v1");
    expect(headersContent).toContain("location = /.well-known/api-catalog");
    expect(headersContent).toContain("return 307 $scheme://$http_host/api/observations/v1?marker_gene=18S&limit=20;");
    expect(headersContent).toContain('rel="cite-as"');
    expect(headersContent).toContain('rel="api-catalog"');
    expect(headersContent).toContain('rel="describes"');
    expect(headersContent).toContain('rel="collection"');
    expect(headersContent).toContain('rel="profile"');
    expect(headersContent).toContain('rel="describedby"; type="text/turtle"');
    expect(headersContent).toContain('rel="linkset"');
    expect(headersContent).toContain("location = /id/profiles");

    // Profile TTL descriptors must declare rel="type" pointing to http://www.w3.org/ns/dx/prof/Profile and rel="self" to profile URI (RT-P01)
    expect(headersContent).toContain("location = /id/profile/marine-genomic-dataset-profile.ttl");
    const genomicTtlBlock = headersContent.substring(
      headersContent.indexOf("location = /id/profile/marine-genomic-dataset-profile.ttl"),
      headersContent.indexOf("}", headersContent.indexOf("location = /id/profile/marine-genomic-dataset-profile.ttl"))
    );
    expect(genomicTtlBlock).toContain('<http://www.w3.org/ns/dx/prof/Profile>; rel="type"');
    expect(genomicTtlBlock).toContain('<http://localhost:8080/id/profile/marine-genomic-dataset-profile>; rel="self"');
    expect(genomicTtlBlock).toContain('rel="http://schema.org/hasPart"');
    expect(genomicTtlBlock).not.toContain('<http://www.w3.org/ns/dx/prof/Profile>; rel="profile"');
    expect(genomicTtlBlock).not.toContain('rfc6906');

    // Versioned profile endpoints must have location blocks, rel="type" to prof:Profile, hasPart to abstract profile, lifecycle links, and Content-Profile
    expect(headersContent).toContain("location = /id/profile/dcat-dataset-profile/3.0.0.ttl");
    const dcatTtlBlock = headersContent.substring(
      headersContent.indexOf("location = /id/profile/dcat-dataset-profile/3.0.0.ttl"),
      headersContent.indexOf("\n}", headersContent.indexOf("location = /id/profile/dcat-dataset-profile/3.0.0.ttl"))
    );
    expect(dcatTtlBlock).toContain('<http://www.w3.org/ns/dx/prof/Profile>; rel="type"');
    expect(dcatTtlBlock).toContain('<http://localhost:8080/id/profile/dcat-dataset-profile>; rel="http://schema.org/hasPart"');
    expect(dcatTtlBlock).toContain('<http://localhost:8080/id/profile/dcat-dataset-profile/2.0.0>; rel="predecessor-version"');
    expect(dcatTtlBlock).toContain('<http://localhost:8080/id/profile/dcat-dataset-profile/history.linkset.json>; rel="version-history"; type="application/linkset+json"');
    expect(dcatTtlBlock).toContain("add_header Content-Profile '<http://www.w3.org/ns/dx/prof/>' always;");

    // Entity representations must emit rel="self" back to conceptual PID (RT-P03) and Content-Profile
    const armsTtlBlock = headersContent.substring(
      headersContent.indexOf("location = /id/dataset/arms-mbon.ttl"),
      headersContent.indexOf("\n}", headersContent.indexOf("location = /id/dataset/arms-mbon.ttl"))
    );
    expect(armsTtlBlock).toContain('<http://localhost:8080/id/dataset/arms-mbon>; rel="self"');
    expect(armsTtlBlock).toContain("add_header Content-Profile '<http://localhost:8080/id/profile/marine-genomic-dataset-profile>' always;");
    expect(armsTtlBlock).toContain('<http://localhost:8080/id/dataset/arms-mbon.linkset>; rel="linkset"; type="application/linkset"');

    const v21TtlStart = headersContent.indexOf("location = /id/dataset/dataset-90/v2.1.ttl");
    const v21TtlBlock = headersContent.substring(v21TtlStart, headersContent.indexOf("\n}", v21TtlStart));
    expect(v21TtlBlock).toContain("add_header Content-Profile '<http://localhost:8080/id/profile/ro-crate-package-profile/1.1.0>' always;");

    const catalogStart = headersContent.indexOf("location = /catalog/");
    const catalogBlock = headersContent.substring(catalogStart, headersContent.indexOf("\n}", catalogStart));
    expect(catalogBlock).toContain("try_files /catalog/index.html =404;");
    expect(catalogBlock).toContain('<http://www.w3.org/ns/dcat#Catalog>; rel="type"');
    expect(catalogBlock).toContain('<https://www.w3.org/TR/vocab-dcat/>; rel="profile"');

    // Sensor latest CSV must reference valid marine-buoy-telemetry-profile, NOT non-existent sensor-telemetry-profile
    expect(headersContent).toContain("location = /data/north-sea-sensors-latest.csv");
    const sensorCsvBlock = headersContent.substring(
      headersContent.indexOf("location = /data/north-sea-sensors-latest.csv"),
      headersContent.indexOf("}", headersContent.indexOf("location = /data/north-sea-sensors-latest.csv"))
    );
    expect(sensorCsvBlock).toContain('/id/profile/marine-buoy-telemetry-profile>; rel="profile"');
    expect(sensorCsvBlock).not.toContain('sensor-telemetry-profile');
  });

  it("generates valid RFC 9727 API Catalog pointing to individual APIs via rel=item", () => {
    const catalogPath = path.join(distDir, ".well-known", "api-catalog");
    expect(fs.existsSync(catalogPath)).toBe(true);

    const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf-8"));
    expect(catalog.linkset).toBeDefined();
    expect(catalog.linkset[0].anchor).toBe("http://localhost:8080/.well-known/api-catalog");
    expect(catalog.linkset[0].item).toBeDefined();
    expect(catalog.linkset[0].item[0].href).toBe("http://localhost:8080/api/observations/v1");
    expect(catalog.linkset[0].alternate[0].type).toBe("application/xml; profile=http://www.sitemaps.org/schemas/sitemap/0.9");
    expect(catalog.linkset[1].anchor).toBe("http://localhost:8080/api/observations/v1");
    expect(catalog.linkset[1].profile[0].href).toBe("https://www.openapis.org/#profile");
  });

  it("generates valid RT-P05 API Linkset and status endpoint at /api/observations/v1/", () => {
    const apiLinksetPath = path.join(distDir, "api", "observations", "v1", "linkset.json");
    const apiLinksetTextPath = path.join(distDir, "api", "observations", "v1", "linkset");
    const apiStatusPath = path.join(distDir, "api", "observations", "v1", "status.json");
    expect(fs.existsSync(apiLinksetPath)).toBe(true);
    expect(fs.existsSync(apiLinksetTextPath)).toBe(true);
    expect(fs.existsSync(apiStatusPath)).toBe(true);

    const apiLinkset = JSON.parse(fs.readFileSync(apiLinksetPath, "utf-8"));
    expect(apiLinkset.linkset).toBeDefined();
    expect(apiLinkset.linkset[0].anchor).toBe("http://localhost:8080/api/observations/v1");
    expect(apiLinkset.linkset[0].profile[0].href).toBe("https://www.openapis.org/#profile");
    expect(apiLinkset.linkset[0].status[0].href).toBe("http://localhost:8080/api/observations/v1/status.json");
    expect(apiLinkset.linkset[0]["cite-as"][0].href).toBe("http://localhost:8080/id/dataset/arms-mbon");
    expect(apiLinkset.linkset[0]["api-catalog"][0].href).toBe("http://localhost:8080/.well-known/api-catalog");
    expect(apiLinkset.linkset[0]["service-desc"][0].href).toBe("http://localhost:8080/api/observations/v1/openapi.json");
    expect(apiLinkset.linkset[0]["service-doc"][0].href).toBe("http://localhost:8080/api/observations/v1/docs/");
    expect(apiLinkset.linkset[0]["service-meta"][0].href).toBe("http://localhost:8080/api/observations/v1/meta.ttl");
    expect(apiLinkset.linkset[0].alternate[0].type).toBe("application/xml; profile=http://www.sitemaps.org/schemas/sitemap/0.9");
  });

  it("confirms legacy top-level API paths are removed", () => {
    expect(fs.existsSync(path.join(distDir, "api", "openapi.json"))).toBe(false);
    expect(fs.existsSync(path.join(distDir, "api", "docs", "index.html"))).toBe(false);
    expect(fs.existsSync(path.join(distDir, "api", "observations", "v1.linkset.json"))).toBe(false);
  });

  it("generates clean sitemap.xml with ResourceSync rs:ln referencing base /id/ paths, rel=type, and rel=profile", () => {
    const sitemapPath = path.join(distDir, "sitemap.xml");
    expect(fs.existsSync(sitemapPath)).toBe(true);

    const sitemapContent = fs.readFileSync(sitemapPath, "utf-8");
    // Clean base PID in <loc>
    expect(sitemapContent).toContain("<loc>http://localhost:8080/id/dataset/arms-mbon</loc>");
    // arms-mbon showcases optional rel=type and alternate format links in the sitemap
    expect(sitemapContent).toContain('rel="type" href="https://schema.org/Dataset"');
    expect(sitemapContent).toContain('rel="alternate" href="http://localhost:8080/id/dataset/arms-mbon.html" type="text/html"');
    expect(sitemapContent).toContain('href="http://localhost:8080/id/dataset/arms-mbon.ttl"');

    // Other resources rely solely on their linkset and do not repeat rel=type or alternate format links
    expect(sitemapContent).toContain("<loc>http://localhost:8080/id/dataset/arms-2018</loc>");
    expect(sitemapContent).not.toContain('rel="alternate" href="http://localhost:8080/id/dataset/arms-2018.html"');
    expect(sitemapContent).toContain('rel="profile" href="http://localhost:8080/id/profile/marine-ecological-baseline-profile"');

    expect(sitemapContent).toContain("<loc>http://localhost:8080/id/profiles</loc>");
    expect(sitemapContent).toContain("<loc>http://localhost:8080/id/dataset/dataset-90/v2.1</loc>");
    expect(sitemapContent).toContain('<rs:ln rel="type" href="http://www.w3.org/ns/dcat#Catalog" />');
    expect(sitemapContent).toContain('<rs:ln rel="profile" href="https://www.w3.org/TR/vocab-dcat/" />');

    const catalogHtml = fs.readFileSync(path.join(distDir, "catalog", "index.html"), "utf-8");
    expect(catalogHtml).toContain('<link rel="type" href="http://www.w3.org/ns/dcat#Catalog">');
    expect(catalogHtml).toContain('<link rel="profile" href="https://www.w3.org/TR/vocab-dcat/">');

    // No xhtml namespace or elements, no invalid dcat-catalog rel
    expect(sitemapContent).not.toContain("xmlns:xhtml");
    expect(sitemapContent).not.toContain("xhtml:link");
    expect(sitemapContent).not.toContain('rel="dcat-catalog"');
  });

  it("generates RT-P07 sitemap-index.xml delegating to modular sub-sitemaps", () => {
    const sitemapIndexPath = path.join(distDir, "sitemap-index.xml");
    const sitemapDatasetsPath = path.join(distDir, "sitemap-datasets.xml");
    const sitemapProfilesPath = path.join(distDir, "sitemap-profiles.xml");
    const sitemapCatalogPath = path.join(distDir, "sitemap-catalog.xml");
    const robotsPath = path.join(distDir, "robots.txt");

    expect(fs.existsSync(sitemapIndexPath)).toBe(true);
    expect(fs.existsSync(sitemapDatasetsPath)).toBe(true);
    expect(fs.existsSync(sitemapProfilesPath)).toBe(true);
    expect(fs.existsSync(sitemapCatalogPath)).toBe(true);
    expect(fs.existsSync(robotsPath)).toBe(true);

    const indexXml = fs.readFileSync(sitemapIndexPath, "utf-8");
    expect(indexXml).toContain("<sitemapindex");
    expect(indexXml).toContain('xmlns:rs="http://www.openarchives.org/rs/terms/"');
    expect(indexXml).toContain("<loc>http://localhost:8080/sitemap-datasets.xml</loc>");
    expect(indexXml).toContain("<loc>http://localhost:8080/sitemap-profiles.xml</loc>");
    expect(indexXml).toContain("<loc>http://localhost:8080/sitemap-catalog.xml</loc>");
    expect(indexXml).toContain('<rs:ln rel="self" href="http://localhost:8080/.well-known/api-catalog" type="application/linkset+json" />');
    expect(indexXml).toContain("<loc>http://localhost:8080/api/observations/v1/sitemap.xml</loc>");
    expect(indexXml).toContain('<rs:ln rel="api-catalog" href="http://localhost:8080/.well-known/api-catalog" />');

    const catalogXml = fs.readFileSync(sitemapCatalogPath, "utf-8");
    expect(catalogXml).toContain('<rs:ln rel="self" href="http://localhost:8080/.well-known/api-catalog" />');
    expect(catalogXml).toContain('<rs:ln rel="type" href="http://www.w3.org/ns/dcat#Catalog" />');
    expect(catalogXml).toContain('<rs:ln rel="profile" href="https://www.openapis.org/#profile" />');
    expect(catalogXml).toContain('<rs:ln rel="alternate" href="http://localhost:8080/api/observations/v1/sitemap.xml" type="application/xml; profile=http://www.sitemaps.org/schemas/sitemap/0.9" />');

    const datasetsXml = fs.readFileSync(sitemapDatasetsPath, "utf-8");
    expect(datasetsXml).toContain("<loc>http://localhost:8080/id/dataset/dataset-90/v2.1</loc>");

    const robotsTxt = fs.readFileSync(robotsPath, "utf-8");
    expect(robotsTxt).toContain("Sitemap: http://localhost:8080/sitemap-index.xml");
    expect(robotsTxt).toContain("Sitemap: http://localhost:8080/sitemap.xml");
  });

  it("generates RT-P08 split linksets with rel=item in JSON master and master HTTP headers", () => {
    const masterLinksetPath = path.join(distDir, "id", "dataset", "arms-mbon.linkset.json");
    const connegLinksetPath = path.join(distDir, "id", "dataset", "arms-mbon.conneg.linkset.json");
    const profilesLinksetPath = path.join(distDir, "id", "dataset", "arms-mbon.profiles.linkset.json");
    const provLinksetPath = path.join(distDir, "id", "dataset", "arms-mbon.provenance.linkset.json");

    expect(fs.existsSync(masterLinksetPath)).toBe(true);
    expect(fs.existsSync(connegLinksetPath)).toBe(true);
    expect(fs.existsSync(profilesLinksetPath)).toBe(true);
    expect(fs.existsSync(provLinksetPath)).toBe(true);

    const master = JSON.parse(fs.readFileSync(masterLinksetPath, "utf-8"));
    const masterItems = master.linkset[0].item;
    expect(masterItems.length).toBe(3);
    expect(masterItems[0].href).toContain("arms-mbon.conneg.linkset.json");
    expect(masterItems[0].type).toBe("application/linkset+json");
    expect(masterItems[1].href).toContain("arms-mbon.profiles.linkset.json");
    expect(masterItems[2].href).toContain("arms-mbon.provenance.linkset.json");

    // Master linkset anchor has cite-as pointing to DOI
    expect(master.linkset[0]["cite-as"][0].href).toBe("http://localhost:8080/doi/10.14284/578");

    // Master linkset HTTP headers contain child fragments as rel="item" and DOI as rel="cite-as"
    const headersConf = fs.readFileSync(path.join(distDir, "nginx-headers.conf"), "utf-8");
    const masterStart = headersConf.indexOf("location = /id/dataset/arms-mbon.linkset.json");
    const masterBlock = headersConf.substring(
      masterStart,
      headersConf.indexOf("\n}", masterStart)
    );
    expect(masterBlock).toContain('<http://localhost:8080/id/dataset/arms-mbon.conneg.linkset.json>; rel="item"');
    expect(masterBlock).toContain('<http://localhost:8080/id/dataset/arms-mbon.profiles.linkset.json>; rel="item"');
    expect(masterBlock).toContain('<http://localhost:8080/id/dataset/arms-mbon.provenance.linkset.json>; rel="item"');
    expect(masterBlock).toContain('<http://localhost:8080/doi/10.14284/578>; rel="cite-as"');
    expect(masterBlock).toContain('<http://localhost:8080/id/dataset/arms-mbon>; rel="describes"');
    expect(masterBlock).not.toContain('http://www.w3.org/ns/json-ld#context');

    const conneg = JSON.parse(fs.readFileSync(connegLinksetPath, "utf-8"));
    expect(conneg.linkset[0].collection[0].href).toBe("http://localhost:8080/id/dataset/arms-mbon.linkset.json");
    expect(conneg.linkset[0].self).toBeUndefined();
    expect(conneg.linkset[0].alternate.length).toBeGreaterThan(0);

    const profilesLs = JSON.parse(fs.readFileSync(profilesLinksetPath, "utf-8"));
    expect(profilesLs.linkset[0].self).toBeUndefined();

    const prov = JSON.parse(fs.readFileSync(provLinksetPath, "utf-8"));
    expect(prov.linkset[0].collection[0].href).toBe("http://localhost:8080/id/dataset/arms-mbon.linkset.json");
    expect(prov.linkset[0].self).toBeUndefined();
    expect(prov.linkset[0].author[0].href).toContain("/id/person/katrina");
  });

  it("generates rtwl: lifted RDF (.weblinks.ttl and .weblinks.jsonld) alongside raw linksets", () => {
    const ttlPath = path.join(distDir, "id", "dataset", "arms-mbon.weblinks.ttl");
    const jsonldPath = path.join(distDir, "id", "dataset", "arms-mbon.weblinks.jsonld");
    const apiTtlPath = path.join(distDir, "api", "observations", "v1", "weblinks.ttl");
    const apiJsonldPath = path.join(distDir, "api", "observations", "v1", "weblinks.jsonld");

    expect(fs.existsSync(ttlPath)).toBe(true);
    expect(fs.existsSync(jsonldPath)).toBe(true);
    expect(fs.existsSync(apiTtlPath)).toBe(true);
    expect(fs.existsSync(apiJsonldPath)).toBe(true);

    const ttlContent = fs.readFileSync(ttlPath, "utf-8");
    expect(ttlContent).toContain("@prefix rtwl: <https://w3id.org/rt/ns/weblink#> .");
    expect(ttlContent).toContain("a rtwl:WebLink");

    const jsonldContent = JSON.parse(fs.readFileSync(jsonldPath, "utf-8"));
    expect(jsonldContent["@context"][0]).toBe("https://w3id.org/rt/ns/weblink.context.jsonld");
    expect(jsonldContent["@type"]).toBe("Linkset");

    const headersConf = fs.readFileSync(path.join(distDir, "nginx-headers.conf"), "utf-8");
    expect(headersConf).toContain("location = /api/observations/v1/weblinks.ttl");
    expect(headersConf).toContain("location = /api/observations/v1/weblinks.jsonld");
    expect(headersConf).not.toContain('http://www.w3.org/ns/json-ld#context');
  });

  it("generates RT-P04 physical data download payload files in dist/data/", () => {
    const zipPayload = path.join(distDir, "data", "arms-mbon-rocrate.zip");
    const csvPayload = path.join(distDir, "data", "arms-mbon-18s.csv");
    const geoJsonPayload = path.join(distDir, "data", "arms-mbon-stations.geojson");

    expect(fs.existsSync(zipPayload)).toBe(true);
    expect(fs.existsSync(csvPayload)).toBe(true);
    expect(fs.existsSync(geoJsonPayload)).toBe(true);

    const headersConf = fs.readFileSync(path.join(distDir, "nginx-headers.conf"), "utf-8");
    expect(headersConf).toContain('location = /data/arms-mbon-rocrate.zip');
    expect(headersConf).toContain('rel="cite-as"');
  });

  it("generates DOI-to-payload redirect map in nginx-coneg.conf", () => {
    const conegConf = fs.readFileSync(path.join(distDir, "nginx-coneg.conf"), "utf-8");
    expect(conegConf).toContain("map $uri $doi_payload_uri {");
    expect(conegConf).toContain('"/doi/10.3897/biss.6.94630" "/data/ro-crate-paper.pdf";');
    expect(conegConf).toContain('"/doi/10.14284/578" "/data/arms-mbon-18s.csv";');
    expect(conegConf).toContain('"/doi/10.14284/412" "/data/arms-2018-samples.csv";');
  });

  it("configures /doi/ routing block in nginx.conf", () => {
    const nginxConf = fs.readFileSync(path.resolve(process.cwd(), "nginx.conf"), "utf-8");
    expect(nginxConf).toContain("location ~ ^/doi/");
    expect(nginxConf).toContain("return 303 $scheme://$http_host$doi_payload_uri;");
  });

  it("generates RT-P04 signposting headers for ro-crate-paper.pdf in nginx-headers.conf", () => {
    const headersConf = fs.readFileSync(path.join(distDir, "nginx-headers.conf"), "utf-8");
    expect(headersConf).toContain("location = /data/ro-crate-paper.pdf");
    expect(headersConf).toContain('<http://localhost:8080/doi/10.3897/biss.6.94630>; rel="cite-as"');
    expect(headersConf).toContain('<http://localhost:8080/id/publication/ro-crate-paper.ttl>; rel="describedby"; type="text/turtle"');
    expect(headersConf).toContain('<http://localhost:8080/id/publication/ro-crate-paper.html>; rel="describedby"; type="text/html"');
    expect(headersConf).toContain('<http://localhost:8080/id/publication/ro-crate-paper.linkset.json>; rel="linkset"; type="application/linkset+json"');
  });

  it("anchors dataset payloads back to a single canonical local DOI in cite-as header", () => {
    const headersConf = fs.readFileSync(path.join(distDir, "nginx-headers.conf"), "utf-8");
    expect(headersConf).toContain('<http://localhost:8080/doi/10.14284/578>; rel="cite-as"');
    expect(headersConf).toContain('<http://localhost:8080/doi/10.14284/412>; rel="cite-as"');

    const armsCsvStart = headersConf.indexOf("location = /data/arms-mbon-18s.csv");
    const armsCsvBlock = headersConf.substring(armsCsvStart, headersConf.indexOf("\n}", armsCsvStart));
    expect(armsCsvBlock.match(/rel="cite-as"/g)?.length).toBe(1);
    expect(armsCsvBlock).toContain('<http://localhost:8080/doi/10.14284/578>; rel="cite-as"');

    const pdfStart = headersConf.indexOf("location = /data/ro-crate-paper.pdf");
    const pdfBlock = headersConf.substring(pdfStart, headersConf.indexOf("\n}", pdfStart));
    expect(pdfBlock.match(/rel="cite-as"/g)?.length).toBe(1);
  });

  // RT-P09 Integration Tests
  it("generates Behavior A DOI mapping in nginx-coneg.conf for Dataset 90 series and releases", () => {
    const conegConf = fs.readFileSync(path.join(distDir, "nginx-coneg.conf"), "utf-8");
    expect(conegConf).toContain('"/doi/10.14284/90" "/data/dataset-90-v2.1.csv";');
    expect(conegConf).toContain('"/doi/10.14284/90.v1.0" "/data/dataset-90-v1.0.csv";');
    expect(conegConf).toContain('"/doi/10.14284/90.v2.0" "/data/dataset-90-v2.0.csv";');
    expect(conegConf).toContain('"/doi/10.14284/90.v2.1" "/data/dataset-90-v2.1.csv";');
  });

  it("generates RFC 8288 Link headers for Dataset 90 Series and Releases in nginx-headers.conf", () => {
    const headersConf = fs.readFileSync(path.join(distDir, "nginx-headers.conf"), "utf-8");
    // History headers
    expect(headersConf).toContain("location = /id/dataset/dataset-90/history.linkset.json");
    expect(headersConf).toContain("location = /id/dataset/dataset-90/history.linkset");
    expect(headersConf).toContain("location = /id/profile/dcat-dataset-profile/history.linkset.json");
    expect(headersConf).toContain("location = /id/profile/ro-crate-package-profile/history.linkset.json");
    expect(headersConf).toContain("default_type application/linkset+json;");
    const d90HistStart = headersConf.indexOf("location = /id/dataset/dataset-90/history.linkset.json");
    const d90HistBlock = headersConf.substring(d90HistStart, headersConf.indexOf("\n}", d90HistStart));
    expect(d90HistBlock).toContain('<https://www.rfc-editor.org/info/rfc9264>; rel="profile"');
    // Ensure CSV payloads do NOT contain rel="collection"
    expect(headersConf).not.toContain('add_header Link \'<http://localhost:8080/id/dataset/dataset-90>; rel="collection"');
  });

  it("supports nested sub-resource routing in nginx.conf", () => {
    const nginxConf = fs.readFileSync(path.resolve(process.cwd(), "nginx.conf"), "utf-8");
    expect(nginxConf).toContain("location ~ ^/id/(?<res_type>[^/]+)/(?<res_name>[^/]+)/(?<res_sub>[^/]+)$");
  });

  it("generates dedicated API sub-sitemap in dist/api/observations/v1/sitemap.xml with rel=self and query entry points", () => {
    const apiSitemapPath = path.join(distDir, "api", "observations", "v1", "sitemap.xml");
    expect(fs.existsSync(apiSitemapPath)).toBe(true);

    const xml = fs.readFileSync(apiSitemapPath, "utf-8");
    expect(xml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"');
    expect(xml).toContain('xmlns:rs="http://www.openarchives.org/rs/terms/"');
    expect(xml).toContain('<rs:ln rel="self" href="http://localhost:8080/api/observations/v1" />');
    expect(xml).toContain('<loc>http://localhost:8080/api/observations/v1?marker_gene=18S&amp;limit=20</loc>');
    expect(xml).toContain('<rs:ln rel="collection" href="http://localhost:8080/api/observations/v1" />');
    expect(xml).toContain('<rs:ln rel="cite-as" href="http://localhost:8080/id/dataset/arms-mbon" />');

    const apiLinksetPath = path.join(distDir, "api", "observations", "v1", "linkset.json");
    const linksetJson = JSON.parse(fs.readFileSync(apiLinksetPath, "utf-8"));
    const primaryAnchor = linksetJson.linkset[0];
    expect(primaryAnchor.alternate).toBeDefined();
    expect(primaryAnchor.alternate[0].href).toBe("http://localhost:8080/api/observations/v1/sitemap.xml");
  });

  it("configures RT-P07 RFC 8288 Link headers in nginx-headers.conf for catalog sitemap, API sitemap, and endpoint", () => {
    const headersConf = fs.readFileSync(path.join(distDir, "nginx-headers.conf"), "utf-8");

    // /sitemap-catalog.xml
    expect(headersConf).toContain("location = /sitemap-catalog.xml");
    expect(headersConf).toContain('<http://localhost:8080/.well-known/api-catalog>; rel="self"');

    // /api/observations/v1/sitemap.xml
    expect(headersConf).toContain("location = /api/observations/v1/sitemap.xml");
    expect(headersConf).toContain('<http://localhost:8080/api/observations/v1>; rel="self"');
    expect(headersConf).toContain('<http://localhost:8080/.well-known/api-catalog>; rel="api-catalog"');

    // /.well-known/api-catalog
    const catBlock = headersConf.substring(
      headersConf.indexOf("location = /.well-known/api-catalog"),
      headersConf.indexOf("\n}", headersConf.indexOf("location = /.well-known/api-catalog"))
    );
    expect(catBlock).toContain('<http://localhost:8080/api/observations/v1>; rel="item"');
    expect(catBlock).toContain('<http://localhost:8080/sitemap-catalog.xml>; rel="alternate"; type="application/xml; profile=http://www.sitemaps.org/schemas/sitemap/0.9"');

    // /api/observations/v1
    const apiBlock = headersConf.substring(
      headersConf.indexOf("location = /api/observations/v1 {"),
      headersConf.indexOf("\n}", headersConf.indexOf("location = /api/observations/v1 {"))
    );
    expect(apiBlock).toContain('<https://www.openapis.org/#profile>; rel="profile"');
    expect(apiBlock).toContain('<http://localhost:8080/api/observations/v1/status.json>; rel="status"; type="application/json"');
    expect(apiBlock).toContain('<http://localhost:8080/api/observations/v1/sitemap.xml>; rel="alternate"; type="application/xml; profile=http://www.sitemaps.org/schemas/sitemap/0.9"');
    expect(apiBlock).toContain('<http://localhost:8080/api/observations/v1>; rel="collection"');
    expect(apiBlock).toContain("add_header Content-Profile '<https://www.openapis.org/#profile>' always;");
  });

  it("configures Access-Control-Allow-Origin * across all routes and location blocks in nginx-headers.conf", () => {
    const headersConf = fs.readFileSync(path.join(distDir, "nginx-headers.conf"), "utf-8");
    const locationBlocks = headersConf.split(/(?=location\s+[=~])/g).filter(b => b.trim().startsWith("location"));

    expect(locationBlocks.length).toBeGreaterThan(0);
    for (const block of locationBlocks) {
      const locationMatch = block.match(/location\s+([^{]+)\{/);
      const locName = locationMatch ? locationMatch[1].trim() : "unknown";
      expect(block).toContain("add_header Access-Control-Allow-Origin * always;");
    }
  });

  it("configures Access-Control-Allow-Origin * and OPTIONS preflight handling in nginx.conf", () => {
    const nginxConf = fs.readFileSync(path.resolve(process.cwd(), "nginx.conf"), "utf-8");
    expect(nginxConf).toContain("add_header Access-Control-Allow-Origin * always;");
    expect(nginxConf).toContain("add_header Access-Control-Allow-Methods \"GET, POST, OPTIONS, HEAD\" always;");
    expect(nginxConf).toContain("add_header Access-Control-Expose-Headers \"Link, Content-Type, Content-Profile, Location\" always;");
    expect(nginxConf).toContain("if ($request_method = 'OPTIONS')");
    expect(nginxConf).toContain("return 204;");
  });
});



