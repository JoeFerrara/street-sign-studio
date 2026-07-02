import { mkdir, writeFile } from "node:fs/promises";
import { basename, join } from "node:path";

const OUT_DIR = "assets/signs";
const COMMONS_API = "https://commons.wikimedia.org/w/api.php";

const assets = [
  ["yield", ["File:MUTCD R1-2.svg"]],
  ["stop", ["File:MUTCD R1-1.svg"]],
  ["speed-limit", ["File:MUTCD R2-1.svg"]],
  ["do-not-enter", ["File:MUTCD R5-1.svg"]],
  ["wrong-way", ["File:MUTCD R5-1a.svg"]],
  ["one-way", ["File:MUTCD R6-1R.svg", "File:MUTCD R6-1.svg"]],
  ["no-left-turn", ["File:MUTCD R3-2.svg"]],
  ["no-right-turn", ["File:MUTCD R3-1.svg"]],
  ["no-u-turn", ["File:MUTCD R3-4.svg"]],
  ["left-turn-only", ["File:MUTCD R3-5L.svg"]],
  ["keep-right", ["File:MUTCD R4-7.svg", "File:MUTCD R4-7a.svg"]],
  ["no-parking", ["File:MUTCD R7-1.svg"]],
  ["disabled-parking", ["File:MUTCD R7-8.svg"]],
  ["hov", ["File:MUTCD R3-10.svg"]],
  ["stop-for-peds", ["File:MUTCD R1-6a.svg"]],
  ["yield-here-peds", ["File:MUTCD R1-5aR.svg", "File:MUTCD R1-5a.svg"]],
  ["railroad-crossbuck", ["File:MUTCD R15-1.svg"]],
  ["railroad-ahead", ["File:MUTCD W10-1.svg"]],
  ["ped-crossing", ["File:MUTCD W11-2.svg"]],
  ["school-crossing", ["File:MUTCD S1-1.svg"]],
  ["school-speed", ["File:MUTCD S5-1.svg"]],
  ["bike-crossing", ["File:MUTCD W11-1.svg"]],
  ["signal-ahead", ["File:MUTCD W3-3.svg"]],
  ["stop-ahead", ["File:MUTCD W3-1.svg"]],
  ["yield-ahead", ["File:MUTCD W3-2.svg"]],
  ["curve-right", ["File:MUTCD W1-2R.svg", "File:MUTCD W1-2.svg"]],
  ["sharp-turn-left", ["File:MUTCD W1-1L.svg", "File:MUTCD W1-1.svg"]],
  ["winding-road", ["File:MUTCD W1-5.svg"]],
  ["slippery", ["File:MUTCD W8-5.svg"]],
  ["hill", ["File:MUTCD W7-1.svg"]],
  ["deer", ["File:MUTCD W11-3.svg"]],
  ["merge", ["File:MUTCD W4-1.svg"]],
  ["added-lane", ["File:MUTCD W4-3.svg"]],
  ["lane-ends", ["File:MUTCD W4-2.svg"]],
  ["divided-highway", ["File:MUTCD W6-1.svg"]],
  ["two-way", ["File:MUTCD W6-3.svg"]],
  ["low-clearance", ["File:MUTCD W12-2.svg"]],
  ["road-work", ["File:MUTCD W20-1.svg"]],
  ["flagger", ["File:MUTCD CW20-7.svg", "File:MUTCD W20-7.svg"]],
  ["detour", ["File:MUTCD M4-9R.svg", "File:MUTCD M4-9L.svg", "File:MUTCD M4-9.svg"]],
  ["road-closed", ["File:MUTCD R11-2.svg"]],
  ["no-passing", ["File:MUTCD W14-3.svg"]],
  ["hospital", ["File:MUTCD D9-2.svg"]],
  ["exit", ["File:MUTCD E1-5.svg"]]
];

async function fetchJson(url) {
  const response = await fetchWithRetry(url);
  return response.json();
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithRetry(url, attempts = 4) {
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    const response = await fetch(url, {
      headers: { "User-Agent": "StreetSignStudio/1.0 (educational asset bundler; contact: https://github.com/JoeFerrara/street-sign-studio)" }
    });
    if (response.ok) return response;
    if (response.status !== 429 || attempt === attempts) {
      throw new Error(`${response.status} ${response.statusText}`);
    }
    const retryAfter = Number(response.headers.get("retry-after") || 0);
    await sleep((retryAfter > 0 ? retryAfter * 1000 : attempt * 2500) + 500);
  }
  throw new Error(`Failed to fetch ${url}`);
}

async function resolveFile(title) {
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    redirects: "1",
    titles: title,
    prop: "imageinfo",
    iiprop: "url|extmetadata"
  });
  const data = await fetchJson(`${COMMONS_API}?${params.toString()}`);
  const page = Object.values(data.query.pages)[0];
  const info = page?.imageinfo?.[0];
  if (!info?.url) return null;
  return {
    title: page.title,
    pageUrl: `https://commons.wikimedia.org/wiki/${page.title.replaceAll(" ", "_")}`,
    url: info.url,
    license: info.extmetadata?.LicenseShortName?.value || "Public domain"
  };
}

async function download(url, path) {
  const response = await fetchWithRetry(url);
  const body = await response.text();
  if (!body.includes("<svg")) {
    throw new Error(`Downloaded file is not SVG: ${url}`);
  }
  await writeFile(path, body);
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const manifest = {};
  const skipped = [];

  for (const [id, titles] of assets) {
    let resolved = null;
    for (const title of titles) {
      resolved = await resolveFile(title);
      if (resolved) break;
    }
    if (!resolved) {
      skipped.push(id);
      continue;
    }

    const filename = `${id}.svg`;
    await download(resolved.url, join(OUT_DIR, filename));
    manifest[id] = {
      file: filename,
      sourceTitle: resolved.title,
      sourceUrl: resolved.pageUrl,
      originalFile: basename(new URL(resolved.url).pathname),
      license: resolved.license
    };
    console.log(`downloaded ${id} <- ${resolved.title}`);
    await sleep(900);
  }

  await writeFile(join(OUT_DIR, "_manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`\nDownloaded ${Object.keys(manifest).length} assets. Skipped: ${skipped.join(", ") || "none"}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
