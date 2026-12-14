import { MarineEntity, getEntityTypeSlug, getEntityNameSlug, getEntityHtmlPath, getEntityIdPath } from "./types";
import { expandUri } from "./rdfSerializer";
import { getResourceById } from "./resources";
import { getProfileById } from "./profiles";
import { getProfileUri } from "./profileGenerator";

export function serializeLinksetText(doc: { linkset: Array<Record<string, any>> }): string {
  const lines: string[] = [];
  const esc = (val: unknown): string => String(val).replace(/\\/g, "\\\\").replace(/"/g, '\\"');

  for (const ctx of doc.linkset) {
    const anchor = ctx.anchor;
    if (!anchor) continue;

    for (const [rel, targets] of Object.entries(ctx)) {
      if (rel === "anchor" || !Array.isArray(targets)) continue;
      for (const target of targets) {
        if (!target || !target.href) continue;
        let line = `<${target.href}>; rel="${esc(rel)}"; anchor="${esc(anchor)}"`;
        for (const [k, v] of Object.entries(target)) {
          if (k === "href" || v === undefined || v === null) continue;
          if (Array.isArray(v)) {
            for (const item of v) {
              if (item !== undefined && item !== null) {
                line += `; ${k}="${esc(item)}"`;
              }
            }
          } else {
            line += `; ${k}="${esc(v)}"`;
          }
        }
        lines.push(line);
      }
    }
  }

  return lines.length > 0 ? `${lines.join(",\n")}\n` : "";
}

export function generateApiServiceLinkset(resource: MarineEntity, baseUrl: string): object {
  const datasetPid = resource.properties?.["dcat:servesDataset"]
    ? expandUri(resource.properties["dcat:servesDataset"], baseUrl)
    : `${baseUrl}/id/dataset/arms-mbon`;

  return {
    linkset: [
      {
        anchor: `${baseUrl}/api/observations/v1`,
        profile: [
          { href: "https://www.openapis.org/#profile" }
        ],
        status: [
          { href: `${baseUrl}/api/observations/v1/status.json`, type: "application/json" }
        ],
        "cite-as": [
          { href: datasetPid }
        ],
        "api-catalog": [
          { href: `${baseUrl}/.well-known/api-catalog` }
        ],
        "service-desc": [
          {
            href: `${baseUrl}/api/observations/v1/openapi.json`,
            type: "application/json",
            profile: "https://www.openapis.org/#profile"
          }
        ],
        "service-doc": [
          {
            href: `${baseUrl}/api/observations/v1/docs/`,
            type: "text/html"
          }
        ],
        "service-meta": [
          {
            href: `${baseUrl}/api/observations/v1/meta.ttl`,
            type: "text/turtle"
          }
        ],
        "alternate": [
          {
            href: `${baseUrl}/api/observations/v1/sitemap.xml`,
            type: "application/xml; profile=http://www.sitemaps.org/schemas/sitemap/0.9"
          }
        ]
      }
    ]
  };
}

export function generateLinkset(resource: MarineEntity, baseUrl: string): object {
  if (resource.category === "service" || resource.category === "api") {
    return generateApiServiceLinkset(resource, baseUrl);
  }

  const resourceUri = expandUri(resource.id, baseUrl);
  const typeSlug = getEntityTypeSlug(resource);
  const nameSlug = getEntityNameSlug(resource);
  const idPath = getEntityIdPath(resource);

  const typeUri = resource.type === "Dataset" ? "https://schema.org/Dataset" : `https://schema.org/${resource.type}`;

  const localDoiUri = resource.doi && resource.doi.startsWith("https://doi.org/")
    ? `${baseUrl}/doi/${resource.doi.replace("https://doi.org/", "")}`
    : undefined;

  let profileUri: string | undefined;
  if (resource.profileId) {
    const prof = getProfileById(resource.profileId);
    profileUri = prof ? getProfileUri(prof, baseUrl) : `${baseUrl}/id/profile/${resource.profileId}`;
  }

  let metadataProfileUri: string | undefined;
  if (resource.metadataProfileId) {
    const mProf = getProfileById(resource.metadataProfileId);
    metadataProfileUri = mProf ? getProfileUri(mProf, baseUrl) : `${baseUrl}/id/profile/${resource.metadataProfileId}`;
  }

  const ttlProfile = metadataProfileUri || profileUri;

  const primaryObj: any = {
    anchor: resourceUri,
    alternate: [
      { href: `${baseUrl}${idPath}.ttl`, type: "text/turtle; charset=utf-8", language: "en", ...(ttlProfile ? { profile: ttlProfile } : {}) },
      { href: `${baseUrl}${idPath}.jsonld`, type: "application/ld+json", language: "en", ...(profileUri ? { profile: profileUri } : {}) },
      { href: `${baseUrl}${idPath}.html`, type: "text/html; charset=utf-8", language: "en" },
      { href: `${baseUrl}${idPath}.rdf`, type: "application/rdf+xml", language: "en", ...(profileUri ? { profile: profileUri } : {}) }
    ],
    ...(localDoiUri ? { "cite-as": [{ href: localDoiUri }] } : {})
  };

  if (resource.type) {
    primaryObj.type = [{ href: typeUri }];
  }

  if (profileUri) {
    primaryObj.profile = [
      { href: profileUri }
    ];
  }

  // RT-P09 Lifecycle & Release Links
  if (resource.latestVersionId) {
    primaryObj["latest-version"] = [{ href: expandUri(resource.latestVersionId, baseUrl) }];
    primaryObj["version-history"] = [{
      href: `${baseUrl}${idPath}/history.linkset.json`,
      type: "application/linkset+json"
    }];
  }
  if (resource.seriesId) {
    const seriesRes = getResourceById(resource.seriesId);
    const seriesUri = seriesRes ? expandUri(seriesRes.id, baseUrl) : `${baseUrl}/id/${typeSlug}/${getEntityNameSlug(resource.seriesId)}`;
    primaryObj.collection = [{ href: seriesUri }];
    primaryObj["version-history"] = [{
      href: `${seriesUri}/history.linkset.json`,
      type: "application/linkset+json"
    }];
    if (resource.predecessorVersionId) {
      primaryObj["predecessor-version"] = [{ href: expandUri(resource.predecessorVersionId, baseUrl) }];
    }
    if (resource.successorVersionId) {
      primaryObj["successor-version"] = [{ href: expandUri(resource.successorVersionId, baseUrl) }];
    }
  }

  // Showcase RT-P08 (Large Linkset Split-Up) on arms-mbon
  if (nameSlug === "arms-mbon") {
    primaryObj.item = [
      {
        href: `${baseUrl}/id/${typeSlug}/${nameSlug}.conneg.linkset.json`,
        type: "application/linkset+json",
        title: "Content Negotiation Variants Linkset",
        "last-modified": "2026-03-01T12:00:00Z",
        change: "updated"
      },
      {
        href: `${baseUrl}/id/${typeSlug}/${nameSlug}.profiles.linkset.json`,
        type: "application/linkset+json",
        title: "Profiles & Conformance Linkset",
        "last-modified": "2026-03-01T12:00:00Z",
        change: "updated"
      },
      {
        href: `${baseUrl}/id/${typeSlug}/${nameSlug}.provenance.linkset.json`,
        type: "application/linkset+json",
        title: "Provenance & Attribution Linkset",
        "last-modified": "2026-03-01T12:00:00Z",
        change: "created"
      }
    ];
  } else if (resource.distributions && resource.distributions.length > 0) {
    primaryObj.item = resource.distributions.map(d => ({
      href: d.downloadUrl.startsWith("http") ? d.downloadUrl : `${baseUrl}${d.downloadUrl}`,
      type: d.mediaType,
      title: d.title
    }));
  }

  // RT-P04 Per-payload anchors & metadata describes -> payload links
  const hasDistributions = Boolean(resource.distributions && resource.distributions.length > 0);
  const describesPayloads = hasDistributions
    ? resource.distributions!.map(d => ({
        href: d.downloadUrl.startsWith("http") ? d.downloadUrl : `${baseUrl}${d.downloadUrl}`,
        type: d.mediaType
      }))
    : [];
  const payloadAnchors = hasDistributions
    ? resource.distributions!.map(d => {
        const payloadUri = d.downloadUrl.startsWith("http") ? d.downloadUrl : `${baseUrl}${d.downloadUrl}`;
        return {
          anchor: payloadUri,
          "cite-as": [{ href: localDoiUri || resourceUri }],
          describedby: [
            { href: `${baseUrl}${idPath}.ttl`, type: "text/turtle" },
            { href: `${baseUrl}${idPath}.jsonld`, type: "application/ld+json" },
            { href: `${baseUrl}${idPath}.html`, type: "text/html" }
          ],
          ...(profileUri ? { profile: [{ href: profileUri }] } : {})
        };
      })
    : [];

  return {
    linkset: [
      primaryObj,
      {
        anchor: `${baseUrl}${idPath}.ttl`,
        self: [{ href: resourceUri }],
        ...(localDoiUri ? { "cite-as": [{ href: localDoiUri }] } : {}),
        ...(metadataProfileUri ? { profile: [{ href: metadataProfileUri }] } : {}),
        ...(hasDistributions ? { describes: describesPayloads } : {})
      },
      {
        anchor: `${baseUrl}${idPath}.jsonld`,
        self: [{ href: resourceUri }],
        ...(localDoiUri ? { "cite-as": [{ href: localDoiUri }] } : {}),
        ...(hasDistributions ? { describes: describesPayloads } : {})
      },
      {
        anchor: `${baseUrl}${idPath}.html`,
        self: [{ href: resourceUri }],
        ...(localDoiUri ? { "cite-as": [{ href: localDoiUri }] } : {}),
        ...(hasDistributions ? { describes: describesPayloads } : {})
      },
      {
        anchor: `${baseUrl}${idPath}.rdf`,
        self: [{ href: resourceUri }],
        ...(localDoiUri ? { "cite-as": [{ href: localDoiUri }] } : {}),
        ...(hasDistributions ? { describes: describesPayloads } : {})
      },
      ...payloadAnchors
    ]
  };
}

export function generateHistoryLinkset(series: MarineEntity, releases: MarineEntity[], baseUrl: string): object {
  const seriesUri = expandUri(series.id, baseUrl);
  const idPath = getEntityIdPath(series);
  const historyUri = `${baseUrl}${idPath}/history.linkset.json`;

  return {
    linkset: [
      {
        anchor: historyUri,
        profile: [{ href: "https://www.rfc-editor.org/info/rfc9264" }],
        describes: [{ href: seriesUri }],
        item: releases.map(rel => ({
          href: expandUri(rel.id, baseUrl),
          version: rel.version,
          "release-date": rel.releaseDate,
          title: rel.title
        }))
      }
    ]
  };
}

export function generateSplitLinksets(resource: MarineEntity, baseUrl: string): Record<string, object> {
  const resourceUri = expandUri(resource.id, baseUrl);
  const typeSlug = getEntityTypeSlug(resource);
  const nameSlug = getEntityNameSlug(resource);
  const masterLinksetUri = `${baseUrl}/id/${typeSlug}/${nameSlug}.linkset.json`;
  const localDoiUri = resource.doi && resource.doi.startsWith("https://doi.org/")
    ? `${baseUrl}/doi/${resource.doi.replace("https://doi.org/", "")}`
    : undefined;
  let profileUri: string | undefined;
  if (resource.profileId) {
    const prof = getProfileById(resource.profileId);
    profileUri = prof ? getProfileUri(prof, baseUrl) : `${baseUrl}/id/profile/${resource.profileId}`;
  }

  return {
    conneg: {
      linkset: [
        {
          anchor: resourceUri,
          collection: [{ href: masterLinksetUri, type: "application/linkset+json" }],
          alternate: [
            { href: `${baseUrl}/id/${typeSlug}/${nameSlug}.ttl`, type: "text/turtle; charset=utf-8", language: "en", ...(profileUri ? { profile: profileUri } : {}) },
            { href: `${baseUrl}/id/${typeSlug}/${nameSlug}.jsonld`, type: "application/ld+json", language: "en", ...(profileUri ? { profile: profileUri } : {}) },
            { href: `${baseUrl}/id/${typeSlug}/${nameSlug}.html`, type: "text/html; charset=utf-8", language: "en" },
            { href: `${baseUrl}/id/${typeSlug}/${nameSlug}.rdf`, type: "application/rdf+xml", language: "en", ...(profileUri ? { profile: profileUri } : {}) }
          ],
          ...(localDoiUri ? { "cite-as": [{ href: localDoiUri }] } : {})
        },
        {
          anchor: `${baseUrl}/id/${typeSlug}/${nameSlug}.ttl`,
          self: [{ href: resourceUri }],
          ...(localDoiUri ? { "cite-as": [{ href: localDoiUri }] } : {})
        },
        {
          anchor: `${baseUrl}/id/${typeSlug}/${nameSlug}.jsonld`,
          self: [{ href: resourceUri }],
          ...(localDoiUri ? { "cite-as": [{ href: localDoiUri }] } : {})
        },
        {
          anchor: `${baseUrl}/id/${typeSlug}/${nameSlug}.html`,
          self: [{ href: resourceUri }],
          ...(localDoiUri ? { "cite-as": [{ href: localDoiUri }] } : {})
        },
        {
          anchor: `${baseUrl}/id/${typeSlug}/${nameSlug}.rdf`,
          self: [{ href: resourceUri }],
          ...(localDoiUri ? { "cite-as": [{ href: localDoiUri }] } : {})
        }
      ]
    },
    profiles: {
      linkset: [
        {
          anchor: resourceUri,
          collection: [{ href: masterLinksetUri, type: "application/linkset+json" }],
          profile: resource.profileId ? [{ href: `${baseUrl}/id/profile/${resource.profileId}` }] : []
        }
      ]
    },
    provenance: {
      linkset: [
        {
          anchor: resourceUri,
          collection: [{ href: masterLinksetUri, type: "application/linkset+json" }],
          author: [{ href: `${baseUrl}/id/person/katrina` }],
          publisher: [{ href: `${baseUrl}/id/institute/vliz` }],
          "http://schema.org/isPartOf": [{ href: `${baseUrl}/id/project/maregraph` }]
        }
      ]
    }
  };
}

export function generateApiCatalog(baseUrl: string): object {
  return {
    linkset: [
      {
        anchor: `${baseUrl}/.well-known/api-catalog`,
        item: [
          {
            href: `${baseUrl}/api/observations/v1`
          }
        ],
        alternate: [
          {
            href: `${baseUrl}/sitemap-catalog.xml`,
            type: "application/xml; profile=http://www.sitemaps.org/schemas/sitemap/0.9"
          }
        ]
      },
      {
        anchor: `${baseUrl}/api/observations/v1`,
        profile: [
          {
            href: "https://www.openapis.org/#profile"
          }
        ],
        alternate: [
          {
            href: `${baseUrl}/api/observations/v1/sitemap.xml`,
            type: "application/xml; profile=http://www.sitemaps.org/schemas/sitemap/0.9"
          }
        ]
      }
    ]
  };
}
