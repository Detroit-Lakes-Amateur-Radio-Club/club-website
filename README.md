# club-website

The public website of the Detroit Lakes Amateur Radio Club (WØEMZ), built with [Astro](https://astro.build) and the [EmDash](https://github.com/emdash-cms/emdash) CMS on Cloudflare Workers.

Needs Node 22.16 or newer.

```bash
npm install
npm run dev      # site at http://localhost:4321, editor at /_emdash/admin
npm run check    # type check and build
npm test         # tests the built site, so run check first
npm run lint     # formatting; npm run format fixes it
```

`seed/seed.json` holds the content types and starting content for a new, empty database. Changing it doesn't change an existing one.

Read [AGENTS.md](AGENTS.md) and [docs/HANDOFF.md](docs/HANDOFF.md) before changing anything.
