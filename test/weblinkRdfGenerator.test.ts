import { describe, it, expect } from "bun:test";
import { generateWeblinksTurtle, generateWeblinksJsonLd } from "../generator/weblinkRdfGenerator";

describe("rtwl: WebLink RDF Generator", () => {
  const sampleLinkset = {
    linkset: [
      {
        anchor: "https://example.org/resource",
        alternate: [
          {
            href: "https://example.org/resource.ttl",
            type: "text/turtle",
            profile: "https://example.org/profiles/marine-ctd-v2"
          }
        ]
      },
      {
        anchor: "https://example.org/profiles/marine-ctd-v2",
        "http://schema.org/hasPart": [
          {
            href: "https://example.org/profiles/base-tabular-v1",
            title: "Base Tabular Profile"
          }
        ]
      }
    ]
  };

  const sourceUri = "https://example.org/resource.linkset.json";

  it("serializes Turtle using rtwl:Linkset, rtwl:WebLink, and rtwl:TargetAttribute", () => {
    const ttl = generateWeblinksTurtle(sampleLinkset, sourceUri);

    expect(ttl).toContain("@prefix rtwl: <https://w3id.org/rt/ns/weblink#> .");
    expect(ttl).toContain("@prefix dct:  <http://purl.org/dc/terms/> .");
    expect(ttl).toContain("[] a rtwl:Linkset ;");
    expect(ttl).toContain(`dct:source <${sourceUri}> ;`);
    expect(ttl).toContain("a rtwl:WebLink");
    expect(ttl).toContain("rtwl:anchor <https://example.org/resource>");
    expect(ttl).toContain('rtwl:rel "alternate"');
    expect(ttl).toContain("rtwl:href <https://example.org/resource.ttl>");
    expect(ttl).toContain("a rtwl:TargetAttribute ;");
    expect(ttl).toContain('rtwl:key "type"');
    expect(ttl).toContain('rtwl:value "text/turtle"');
    expect(ttl).toContain('rtwl:key "profile"');
    expect(ttl).toContain("rtwl:value <https://example.org/profiles/marine-ctd-v2>");
    expect(ttl).toContain("rtwl:rel <http://schema.org/hasPart>");
    expect(ttl).toContain('rtwl:key "title"');
    expect(ttl).toContain('rtwl:value "Base Tabular Profile"');
  });

  it("serializes JSON-LD referencing canonical weblink.context.jsonld", () => {
    const jsonStr = generateWeblinksJsonLd(sampleLinkset, sourceUri);
    const parsed = JSON.parse(jsonStr);

    expect(parsed["@context"]).toEqual([
      "https://w3id.org/rt/ns/weblink.context.jsonld",
      { dct: "http://purl.org/dc/terms/" }
    ]);
    expect(parsed["@type"]).toBe("Linkset");
    expect(parsed["dct:source"]).toEqual({ "@id": sourceUri });
    expect(parsed.link).toHaveLength(2);

    const first = parsed.link[0];
    expect(first["@type"]).toBe("WebLink");
    expect(first.anchor).toBe("https://example.org/resource");
    expect(first.rel).toBe("alternate");
    expect(first.href).toBe("https://example.org/resource.ttl");
    expect(first.attribute).toEqual([
      { "@type": "TargetAttribute", key: "type", value: "text/turtle" },
      { "@type": "TargetAttribute", key: "profile", value: { "@id": "https://example.org/profiles/marine-ctd-v2" } }
    ]);

    const second = parsed.link[1];
    expect(second.rel).toEqual({ "@id": "http://schema.org/hasPart" });
    expect(second.attribute).toEqual([
      { "@type": "TargetAttribute", key: "title", value: "Base Tabular Profile" }
    ]);
  });
});
