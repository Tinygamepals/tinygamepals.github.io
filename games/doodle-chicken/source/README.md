# Doodle Chicken source

Use Node.js 22 and run `npm ci` here. Run `npm run build` to compile, `npm test` for deterministic tests and `npm run preview` for local play. Install browser dependencies with `npx playwright install --with-deps chromium webkit` and run `npm run browser` for browser coverage.

For a release, run `npm run stage` from this directory and commit the generated parent index and new hashed assets alongside the source. CI independently rebuilds and verifies those files. The repository's existing Pages deployment serves the parent directory. Previous fingerprinted assets are retained for cached clients. The public URL and IndexedDB origin remain stable.

See [architecture](ARCHITECTURE.md) and [product decisions](docs/product-decisions.md).
