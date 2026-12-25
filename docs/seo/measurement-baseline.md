# Measurement baseline — 2026-12-25

## Actual evidence
| Metric | Result | Tool |
| --- | --- | --- |
| Source articles | 8 (3 current, 5 archived) | GitHub tree/frontmatter inspection |
| AppSync PNG source size | 6,279,532 bytes | Git tree |
| i.jpg source size | 389,883 bytes | Git tree |
| Live HTTP status / redirect chains | Unavailable | Web open failed; curl DNS error |
| Build output | Unavailable | git ls-remote DNS error; no checkout/build |
| Lighthouse mobile/desktop scores, LCP, CLS, TBT | Not measured | Browser unavailable |
| Field LCP, INP, CLS | Unknown | CrUX not queried |
| JS/CSS/image transfer, caching/compression | Not measured | No HTTP/browser access |
| Search clicks, impressions, CTR, position, indexed URLs, backlinks | Unknown | No authenticated reports |
| Analytics / Bing configuration | Unknown | No account access |

No missing value is zero. Source sizes are not transfer measurements.

## Reproduction
1. In network-enabled environment record git rev-parse HEAD, Node/npm versions and existing dependency state. Run npm run build only with existing dependencies (no install under this authorization). Inspect dist HTML, sitemap and robots; enumerate routes and confirm no drafts/research files.
2. Run curl -sSIL for http/https, apex/www and slash/no-slash variants of home, blog, archive, all eight articles and historical tags. Record status chain and final URL. GET HTML and inspect canonical, robots, title, description, OG, schema, h1, author, dates and links. Test missing route and contact/success. Crawl internal links and check external links without treating transient blocks as broken. Compare Netlify deployed commit to main.
3. Run PageSpeed Insights or existing Lighthouse tooling on home, blog, each new essay and representative archive article, mobile and desktop. Record date, URL, tool version, device profile, throttling, three runs and median scores/LCP/CLS/TBT. Inspect network transfer sizes and cache/compression headers. Lab TBT is not field INP. Record CrUX 28-day p75 LCP/INP/CLS separately, URL vs origin scope and missing data. Good thresholds: LCP <=2.5s, INP <=200ms, CLS <=0.1. Do not substitute lab for field.
4. Owner: confirm existing Google Search Console domain property, verify if necessary, provide exports for last 28 and 90 days (queries, pages, clicks, impressions, CTR, position), indexing report, sitemap status, links and URL inspection for three essays and five archived URLs. Compare periods cautiously because essays are new. Bing Webmaster Tools: confirm property and export analogous data. Confirm analytics provider and consent requirements before considering tracking. No account creation or scripts authorized.
5. Record baseline before fixes, repeat same lab procedure after deploy, review search visibility at 28/90 days. Search Console counts are not a complete backlink inventory. No claim of ranking or index coverage from site: queries alone.
