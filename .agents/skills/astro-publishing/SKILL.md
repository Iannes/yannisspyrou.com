---
name: astro-publishing
description: Integrate owner-approved articles into the existing Astro blog and validate output.
---

# Astro publishing

Follow the [SEO skill](../seo/SKILL.md) and root AGENTS.md and [publishing workflow](../../../docs/editorial/publishing-workflow.md). Confirm explicit approval of the exact final article before moving content into src/content/blog/. Inspect current schema and existing posts; use required frontmatter, stable slug, accurate dates, tags and accessible media. Preserve existing routes, design and RSS removal. Check code fences, MDX syntax, internal links and asset rights.

Run npm run build (includes npm run check:seo) and verify affected blog/tag routes and existing required checks when environment permits. Record exact result and revision; unavailable checks are not passes. Do not deploy, merge publication changes or bypass failed validation without applicable owner authorization. Keep draft and tracker consistent after confirmed publication.
