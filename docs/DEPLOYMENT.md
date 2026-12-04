# Portable deployment

The 4 December Vercel failure was caused by the repository's intentional external-hosting guard, not the npm cache warning. The approved GitHub build remains unchanged. Other providers use an explicit root-path build, so manifests, service workers, canonical URLs and QR links do not retain `/Hotel-Premier/`.

## Vercel: simplest path for this static PWA

The root `vercel.json` selects the static build, skips unnecessary dependency installation and serves only `dist/`. Vercel uses this JSON configuration; the requested YAML automation is `.github/workflows/vercel.yml`. `compose.yaml` is for Docker hosts, not a Vercel project configuration file.

1. Import the repository with the project root directory set to the repository root. Use the committed configuration rather than an old dashboard build override.
2. Build command: `node scripts/build-portable.cjs`. Output directory: `dist`. Framework preset: Other. The build itself has no third-party dependencies. Node 24 or newer is supported.
3. Set `PUBLIC_SITE_URL` to the intended public HTTPS origin, such as `https://your-project.vercel.app`. For automatic Vercel preview addresses it can be omitted when the standard `VERCEL_URL` system variable is available. Do not include `/Hotel-Premier/`, passwords, query parameters or fragments.
4. Redeploy the reviewed commit. Verify home/menu/stay/tariffs, images, enquiry, manifest and service worker on the new address before moving any real domain.

This prepares an additional deployment; it does not move `hotelpremier.in`, change DNS or disable GitHub Pages. A new origin has separate device-local Admin data and PIN setup. Private backups must never be committed or uploaded as deployment assets. Content edits still require reviewed publishing.

### Optional manual GitHub YAML workflow

`Manual Vercel release` has no push trigger. It runs only from main with `GO_LIVE=true`, and retains the existing production environment approval. Configure repository secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`, and variable `VERCEL_PUBLIC_SITE_URL`. Keep the token private and limit it to the intended account/project. Create or enter credentials yourself; never add them to source files. Select preview first. The production choice is an explicit Vercel production deployment and should only be selected when intended.

Direct deployments from Vercel's dashboard or Git integration do not inherit GitHub's production environment approval. Use the manual workflow if you need the same owner-review step. No Vercel account connection, token, paid plan, domain binding or live deployment was created during this code change.

## Docker and Docker Compose

The same static public build can run on a host supporting standard Docker/OCI containers. GitHub Pages serves static files and cannot run a container. Vercel currently also documents a container runtime, but its native static deployment above avoids running a function for every static request. The included Dockerfile targets ordinary container hosts and is not configured as the Vercel framework preset.

Local preview:

```sh
docker compose up --build -d
```

Open `http://localhost:8080`. The default binding is localhost only.

Build for another host, using that host's actual public address:

```sh
docker build --build-arg PUBLIC_SITE_URL=https://your-public-host.example -t hotel-premier-pwa:release .
docker run --rm -p 127.0.0.1:8080:8080 --read-only --cap-drop=ALL --security-opt=no-new-privileges hotel-premier-pwa:release
```

Put an HTTPS reverse proxy in front of port 8080, or use the container provider's managed HTTPS ingress. The runtime listens on `0.0.0.0` and honors `PORT` (default 8080). Rebuild when changing the public address because public URL metadata is compiled into the static files. Rebuild after content or image changes. No guest database, browser storage or administrator credentials are part of the image.

For a Compose server, set the public `PUBLIC_SITE_URL` before building. `HOST_PORT` changes the host port and `BIND_ADDRESS` changes the host binding if a provider needs it. Keeping localhost binding behind a reverse proxy is the default. The container runs as a non-root user with a read-only filesystem, no Linux capabilities, a health check at `/healthz`, graceful shutdown and video byte-range support. Only explicitly selected public files enter the final runtime stage; the build context excludes private exports, `.git`, `.env`, local caches and dependencies.

## Release checks and limitations

An unfinished `content/publish-state.json` batch still blocks both build paths. Portable builds cannot enable token-based direct publishing or the GitHub gate. The original `npm run build`, GitHub workflows, release configuration and custom-domain confirmations keep their existing semantics. Do not point a container at the repository root; the runtime serves only generated public output.

Run `npm run build && npm run check && npm test` before release. The regression suite additionally builds as Vercel at a root URL and tests the public HTTP runtime, path protection, ranges, cache headers and manifest scope; it restores the normal GitHub build afterward.

Docker is not installed on the current PC. The Container smoke test workflow builds and runs the real image on a Docker-enabled GitHub runner, verifies its non-root read-only runtime and public HTTP paths, then removes the temporary test container. Consult the PR checks for the current result. A successful container test is not acceptance testing on every provider. No provider is guaranteed unlimited or permanently free; review the chosen plan before enabling billable services. No paid services are enabled by these files.

Official references checked 4 December 2026: [Vercel configuration](https://vercel.com/docs/project-configuration/vercel-json), [Vercel container runtime](https://vercel.com/docs/functions/runtimes/container), [Vercel usage limits](https://vercel.com/docs/limits/fair-use-guidelines).
