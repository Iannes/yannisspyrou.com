---
name: seo
description: Preserve technical search discoverability and validate SEO when publishing articles or changing metadata, routes, templates, archives or deployment configuration.
---

# SEO infrastructure

Use with root AGENTS.md, the Astro publishing and editorial review skills. Read [SEO documentation](../../../docs/seo/README.md), the current improvement plan and relevant dated evidence before changing SEO infrastructure. Inspect actual code and generated output; do not treat historical audit findings as current defects.

## Editorial discoverability

- Preserve the author's voice and approved article title/body. Write accurate, distinct descriptions that summarize the actual article; avoid keyword stuffing, arbitrary character limits and unsupported ranking claims.
- Prefer meaningful headings, accessible HTML and media, natural contextual links to relevant essays and verified public research. Check evidence links and author attribution. Never expose private project material.
- Reuse meaningful existing tags where appropriate; avoid case variants and keyword-driven tag proliferation. Encode tag path segments correctly.
- Keep publication and modification dates truthful. Do not refresh dates merely for SEO. Obtain owner approval for substantive editorial changes.

## Technical invariants

- Derive canonical and social URLs from shared site configuration and route identity. Preserve the existing configured www HTTPS host and trailing-slash convention until production redirects and owner host preference are verified. Do not independently migrate domains, change DNS or introduce redirect rules.
- Keep one self-referencing canonical per indexable page, consistent sitemap URLs, accurate title/description, valid structured data and truthful authorship. Use shared layouts rather than duplicating metadata in articles.
- Preserve published slugs and historical tag routes. Archived articles remain accessible and indexable; do not redirect them to the archive or blanket-noindex them. Keep archive and current listings separate.
- Exclude drafts from generated article and tag routes, listings and sitemap. Keep drafts, research journal and docs outside production output. Utility success and error pages remain noindex and outside sitemap.
- Keep robots.txt consistent with sitemap configuration. llms.txt is optional maintenance, not a proven ranking mechanism. RSS remains intentionally removed.

## Validation gate

Run `npm run build` (includes `npm run check:seo`). Inspect relevant generated HTML, sitemap and links. Review scripts/check-seo.mjs coverage; passing checks do not prove every invariant, search indexation or production redirects. For route changes test encoded paths, archive preservation and draft exclusion with targeted fixtures where feasible. Do not weaken assertions to pass a build. Fix the cause and rerun. If local execution is unavailable, obtain a successful Netlify preview for the exact revision before merging SEO changes; record limitations and do not claim unrun checks passed. Verify production separately after authorized deployment.

## Measurement and maintenance

Use docs/seo as the authoritative audit, priority and measurement record. Record dated evidence, revision, tool and scope; distinguish source observations, generated output, production HTTP evidence, lab performance and authenticated search data. Update the relevant record when findings are resolved or new evidence appears; append operational checkpoints to dated agent memory without copying the audit. Prioritize measured problems and current authoritative search documentation over speculative optimization. Do not invent traffic, rankings, Core Web Vitals or backlinks. No new tracking, external accounts, purchases or changes to editorial approval rules without owner authorization.

## Contextual internal links

When preparing a new article, inspect relevant existing published articles for natural opportunities to link in both directions. Prefer descriptive anchor text embedded in existing prose; preserve the author's voice and avoid forced links or keyword stuffing. Verify destination routes and distinguish proposed links from applied changes. Existing published articles may be edited only with applicable owner approval; the editorial pilot may propose such changes but must not publish them autonomously.
