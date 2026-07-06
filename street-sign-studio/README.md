# Street Sign Studio

Street Sign Studio is a static classroom prototype for teaching U.S. street signs. It combines a searchable sign library, sign recognition cues, driver and pedestrian expectations, a canvas simulator, and a quick matching quiz.

## Run

```bash
npm run start
```

Then open:

```text
http://127.0.0.1:5897
```

The app has no runtime build step. `playwright` is installed only as a local dev dependency for verification.

## GitHub Pages

Yes, this can run directly from GitHub Pages because it is a static app with relative asset paths.

After the public repository is pushed:

1. Open the repository on GitHub.
2. Go to `Settings` -> `Pages`.
3. Set `Build and deployment` to `Deploy from a branch`.
4. Choose branch `main` and folder `/root`.
5. Save.

The site will be available at a URL like:

```text
https://<your-github-username>.github.io/street-sign-studio/
```

## Current Scope

- 46 U.S. sign lessons across regulatory, warning, pedestrian, school, work-zone, and guide signs.
- Public-domain MUTCD SVG artwork for 43 signs, with generated fallback art for the remaining guide examples.
- Scenario simulator with correct and ignored behaviors.
- Randomized ignored-sign outcomes: crash, near miss, or enforcement response depending on sign risk.
- Quiz mode that asks students to match signs to expected driver behavior.
- Plan mode that describes the teaching structure for future expansion.

## Source Context

The content is based on public FHWA MUTCD categories, sign principles, and FHWA sign-library naming. Bundled sign artwork in `assets/signs` is downloaded by `scripts/fetch-mutcd-assets.mjs` from public-domain MUTCD SVG files on Wikimedia Commons; `assets/signs/_manifest.json` records the source title, source URL, original file, and license for each bundled file. Local law and posted conditions still control in real driving.

- FHWA MUTCD News and current edition notes: https://mutcd.fhwa.dot.gov/mutcd_news.htm
- FHWA sign principles and types: https://highways.dot.gov/safety/local-rural/maintenance-signs-and-sign-supports/ii-sign-principles-and-types
- FHWA Signs Library Series R: https://highways.fhwa.dot.gov/federal-lands/cadd-support/signs-library-series-r
- FHWA Signs Library Series W: https://highways.dot.gov/federal-lands/cadd-support/signs-library-series-w
- FHWA Signs Library Series S: https://highways.dot.gov/federal-lands/cadd-support/signs-library-series-s
