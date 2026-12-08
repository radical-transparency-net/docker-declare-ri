export interface WebLinkTarget {
  href: string;
  [key: string]: unknown;
}

export interface LinksetAnchorBlock {
  anchor: string;
  [rel: string]: string | WebLinkTarget[] | unknown;
}

export interface LinksetDocument {
  linkset?: LinksetAnchorBlock[];
}

function escapeTurtleString(val: string): string {
  return val
    .replace(/\\/g, "\\\\")
    .replace(/"/g, '\\"')
    .replace(/\r/g, "\\r")
    .replace(/\n/g, "\\n");
}

function isUriRel(rel: string): boolean {
  return rel.startsWith("http://") || rel.startsWith("https://");
}

function isUriAttrValue(key: string, val: string): boolean {
  return key === "profile" || val.startsWith("http://") || val.startsWith("https://");
}

function extractWebLinks(linksetDoc: LinksetDocument): Array<{
  anchor: string;
  rel: string;
  href: string;
  attributes: Array<{ key: string; value: string }>;
}> {
  const results: Array<{
    anchor: string;
    rel: string;
    href: string;
    attributes: Array<{ key: string; value: string }>;
  }> = [];

  for (const block of linksetDoc?.linkset || []) {
    const anchor = block.anchor;
    if (!anchor) continue;

    for (const [rel, entries] of Object.entries(block)) {
      if (rel === "anchor" || !Array.isArray(entries)) continue;

      for (const target of entries) {
        if (!target || typeof target.href !== "string") continue;

        const attributes: Array<{ key: string; value: string }> = [];
        for (const [k, rawVal] of Object.entries(target)) {
          if (k === "href" || rawVal === undefined || rawVal === null) continue;
          if (Array.isArray(rawVal)) {
            for (const item of rawVal) {
              if (item !== undefined && item !== null) {
                attributes.push({ key: k, value: String(item) });
              }
            }
          } else {
            attributes.push({ key: k, value: String(rawVal) });
          }
        }

        results.push({
          anchor,
          rel,
          href: target.href,
          attributes
        });
      }
    }
  }

  return results;
}

/**
 * Generates an rtwl:Linkset Turtle graph reifying every observed web link
 * from an RFC 9264 Linkset document without losing target attributes.
 */
export function generateWeblinksTurtle(linksetObj: LinksetDocument, sourceLinksetUri: string): string {
  const links = extractWebLinks(linksetObj);

  let ttl = `@prefix rtwl: <https://w3id.org/rt/ns/weblink#> .\n`;
  ttl += `@prefix dct:  <http://purl.org/dc/terms/> .\n\n`;
  ttl += `[] a rtwl:Linkset ;\n`;
  ttl += `    dct:source <${sourceLinksetUri}>`;

  if (links.length === 0) {
    ttl += ` .\n`;
    return ttl;
  }

  const linkBlocks = links.map(link => {
    const relTerm = isUriRel(link.rel) ? `<${link.rel}>` : `"${escapeTurtleString(link.rel)}"`;
    const lines: string[] = [
      `        a rtwl:WebLink`,
      `        rtwl:anchor <${link.anchor}>`,
      `        rtwl:rel ${relTerm}`,
      `        rtwl:href <${link.href}>`
    ];

    if (link.attributes.length > 0) {
      const attrBlocks = link.attributes.map(attr => {
        const valTerm = isUriAttrValue(attr.key, attr.value)
          ? `<${attr.value}>`
          : `"${escapeTurtleString(attr.value)}"`;
        return `[\n            a rtwl:TargetAttribute ;\n            rtwl:key "${escapeTurtleString(attr.key)}" ;\n            rtwl:value ${valTerm}\n        ]`;
      });
      lines.push(`        rtwl:attribute ${attrBlocks.join(" , ")}`);
    }

    return `[\n${lines.join(" ;\n")}\n    ]`;
  });

  ttl += ` ;\n    rtwl:link ${linkBlocks.join(" , ")} .\n`;
  return ttl;
}

/**
 * Generates an rtwl:Linkset JSON-LD 1.1 document referencing the canonical
 * https://w3id.org/rt/ns/weblink.context.jsonld context.
 */
export function generateWeblinksJsonLd(linksetObj: LinksetDocument, sourceLinksetUri: string): string {
  const links = extractWebLinks(linksetObj);

  const jsonldLinks = links.map(link => {
    const entry: Record<string, unknown> = {
      "@type": "WebLink",
      anchor: link.anchor,
      rel: isUriRel(link.rel) ? { "@id": link.rel } : link.rel,
      href: link.href
    };

    if (link.attributes.length > 0) {
      entry.attribute = link.attributes.map(attr => ({
        "@type": "TargetAttribute",
        key: attr.key,
        value: isUriAttrValue(attr.key, attr.value) ? { "@id": attr.value } : attr.value
      }));
    }

    return entry;
  });

  const doc = {
    "@context": [
      "https://w3id.org/rt/ns/weblink.context.jsonld",
      {
        dct: "http://purl.org/dc/terms/"
      }
    ],
    "@type": "Linkset",
    "dct:source": { "@id": sourceLinksetUri },
    link: jsonldLinks
  };

  return JSON.stringify(doc, null, 2);
}
