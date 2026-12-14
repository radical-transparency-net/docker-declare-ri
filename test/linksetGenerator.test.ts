import { describe, expect, it } from "bun:test";
import { getResourceById, RESOURCES } from "../generator/resources";
import { generateLinkset, generateHistoryLinkset, serializeLinksetText } from "../generator/linksetGenerator";
import { getProfileById, PROFILES } from "../generator/profiles";
import { generateProfileLinkset, generateProfileHistoryLinkset } from "../generator/profileGenerator";

describe("RT-P09 Standalone Linksets", () => {
  const BASE_URL = "http://localhost:8080";

  it("generates Series linkset with latest-version and version-history", () => {
    const series = getResourceById("resource-dataset-90")!;
    const ls: any = generateLinkset(series, BASE_URL);
    const anchor = ls.linkset[0];
    expect(anchor.anchor).toBe(`${BASE_URL}/id/dataset/dataset-90`);
    expect(anchor["latest-version"][0].href).toBe(`${BASE_URL}/id/dataset/dataset-90/v2.1`);
    expect(anchor["version-history"][0].href).toBe(`${BASE_URL}/id/dataset/dataset-90/history.linkset.json`);
    expect(anchor["version-history"][0].type).toBe("application/linkset+json");
    expect(anchor["cite-as"][0].href).toBe(`${BASE_URL}/doi/10.14284/90`);
  });

  it("generates Release v2.1 linkset with predecessor-version, profile, and metadata profile", () => {
    const v21 = getResourceById("resource-dataset-90-v2.1")!;
    const ls: any = generateLinkset(v21, BASE_URL);
    const primary = ls.linkset[0];
    expect(primary.anchor).toBe(`${BASE_URL}/id/dataset/dataset-90/v2.1`);
    expect(primary["predecessor-version"][0].href).toBe(`${BASE_URL}/id/dataset/dataset-90/v2.0`);
    expect(primary["version-history"][0].href).toBe(`${BASE_URL}/id/dataset/dataset-90/history.linkset.json`);
    expect(primary["version-history"][0].type).toBe("application/linkset+json");
    expect(primary.profile[0].href).toBe(`${BASE_URL}/id/profile/dcat-dataset-profile/3.0.0`);
    expect(primary.collection[0].href).toBe(`${BASE_URL}/id/dataset/dataset-90`);

    const ttlAnchor = ls.linkset.find((entry: any) => entry.anchor === `${BASE_URL}/id/dataset/dataset-90/v2.1.ttl`);
    expect(ttlAnchor).toBeDefined();
    expect(ttlAnchor.profile[0].href).toBe(`${BASE_URL}/id/profile/ro-crate-package-profile/1.1.0`);
    expect(ttlAnchor.describes[0].href).toBe(`${BASE_URL}/data/dataset-90-v2.1.csv`);

    const payloadAnchor = ls.linkset.find((entry: any) => entry.anchor === `${BASE_URL}/data/dataset-90-v2.1.csv`);
    expect(payloadAnchor).toBeDefined();
    expect(payloadAnchor["cite-as"][0].href).toBe(`${BASE_URL}/doi/10.14284/90.v2.1`);
    expect(payloadAnchor.describedby[0].href).toBe(`${BASE_URL}/id/dataset/dataset-90/v2.1.ttl`);
  });

  it("generates History linkset with item entries containing version, release-date, title, and rfc9264 profile", () => {
    const series = getResourceById("resource-dataset-90")!;
    const releases = [
      getResourceById("resource-dataset-90-v1.0")!,
      getResourceById("resource-dataset-90-v2.0")!,
      getResourceById("resource-dataset-90-v2.1")!
    ];
    const ls: any = generateHistoryLinkset(series, releases, BASE_URL);
    expect(ls.linkset[0].anchor).toBe(`${BASE_URL}/id/dataset/dataset-90/history.linkset.json`);
    expect(ls.linkset[0].profile[0].href).toBe("https://www.rfc-editor.org/info/rfc9264");
    expect(ls.linkset[0].item).toHaveLength(3);
    expect(ls.linkset[0].item[0].version).toBe("1.0");
    expect(ls.linkset[0].item[0]["release-date"]).toBe("2023-06-02");
    expect(ls.linkset[0].item[2].version).toBe("2.1");
  });

  it("serializes RFC 9264 application/linkset plain-text and sets representation profile/language attributes", () => {
    const arms = getResourceById("resource-arms-mbon")!;
    const ls: any = generateLinkset(arms, BASE_URL);
    const ttlAlt = ls.linkset[0].alternate.find((a: any) => a.href.endsWith(".ttl"));
    expect(ttlAlt.language).toBe("en");
    expect(ttlAlt.profile).toBe(`${BASE_URL}/id/profile/marine-genomic-dataset-profile`);

    expect(ls.linkset[0].item[0]["last-modified"]).toBe("2026-03-01T12:00:00Z");
    expect(ls.linkset[0].item[0].change).toBe("updated");
    expect(ls.linkset[0].item[2].change).toBe("created");

    const text = serializeLinksetText(ls);
    expect(text).toContain(`<${BASE_URL}/doi/10.14284/578>; rel="cite-as"; anchor="${BASE_URL}/id/dataset/arms-mbon"`);
    expect(text).toContain(`rel="alternate"; anchor="${BASE_URL}/id/dataset/arms-mbon"`);
    expect(text).toContain(`profile="${BASE_URL}/id/profile/marine-genomic-dataset-profile"`);

    const v21 = getResourceById("resource-dataset-90-v2.1")!;
    const v21Ls: any = generateLinkset(v21, BASE_URL);
    const v21TtlAlt = v21Ls.linkset[0].alternate.find((a: any) => a.href.endsWith(".ttl"));
    expect(v21TtlAlt.profile).toBe(`${BASE_URL}/id/profile/ro-crate-package-profile/1.1.0`);
  });

  it("generates Profile release linkset with rel=http://schema.org/hasPart and typed version-history linkset", () => {
    const v11 = getProfileById("ro-crate-package-profile-1.1.0")!;
    const ls: any = generateProfileLinkset(v11, BASE_URL);
    const anchor = ls.linkset[0];
    expect(anchor.anchor).toBe(`${BASE_URL}/id/profile/ro-crate-package-profile/1.1.0`);
    expect(anchor["http://schema.org/hasPart"][0].href).toBe(`${BASE_URL}/id/profile/ro-crate-package-profile`);
    expect(anchor["predecessor-version"][0].href).toBe(`${BASE_URL}/id/profile/ro-crate-package-profile/1.0.0`);
    expect(anchor["version-history"][0].href).toBe(`${BASE_URL}/id/profile/ro-crate-package-profile/history.linkset.json`);
    expect(anchor["version-history"][0].type).toBe("application/linkset+json");
  });

  it("generates DCAT-3 AP Dataset Profile releases with SemVer", () => {
    const dcat3 = getProfileById("dcat-dataset-profile-3.0.0")!;
    const ls: any = generateProfileLinkset(dcat3, BASE_URL);
    const anchor = ls.linkset[0];
    expect(anchor.anchor).toBe(`${BASE_URL}/id/profile/dcat-dataset-profile/3.0.0`);
    expect(anchor["predecessor-version"][0].href).toBe(`${BASE_URL}/id/profile/dcat-dataset-profile/2.0.0`);
    expect(anchor["version-history"][0].href).toBe(`${BASE_URL}/id/profile/dcat-dataset-profile/history.linkset.json`);
    expect(anchor["version-history"][0].type).toBe("application/linkset+json");
  });

  it("generates Profile history linkset with item list and history.linkset.json anchor", () => {
    const absProf = getProfileById("ro-crate-package-profile")!;
    const versions = [
      getProfileById("ro-crate-package-profile-1.0.0")!,
      getProfileById("ro-crate-package-profile-1.1.0")!
    ];
    const ls: any = generateProfileHistoryLinkset(absProf, versions, BASE_URL);
    expect(ls.linkset[0].anchor).toBe(`${BASE_URL}/id/profile/ro-crate-package-profile/history.linkset.json`);
    expect(ls.linkset[0].profile[0].href).toBe("https://www.rfc-editor.org/info/rfc9264");
    expect(ls.linkset[0].item).toHaveLength(2);
    expect(ls.linkset[0].item[0].version).toBe("1.0.0");
  });
});
