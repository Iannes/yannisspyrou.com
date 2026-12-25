# Improvement plan

Owner approval required for each implementation phase. Finding IDs refer to the [audit](audits/2026-12-25.md). Impact is expected, not measured.

| Order | Task | Impact | Effort | Confidence / dependency |
| --- | --- | --- | --- | --- |
| P0 | Verify deployed revision, build and crawl (SEO-10) | High | Small–medium | High; network-enabled environment and existing dependencies |
| P1 | Establish canonical host/slash policy and shared canonical metadata (SEO-01,06) | High | Small–medium | High; P0 and owner host decision |
| P1 | Align site titles/descriptions with editorial direction (SEO-02) | High | Small | High; owner approves copy |
| P1 | Capture Search Console baseline and submit verified sitemap | High measurement value | Small | High; owner account access |
| P2 | Author identity, article schema, social metadata (SEO-03) | Medium | Medium | High for clarity; no guaranteed ranking |
| P2 | Draft exclusion and route regression checks (SEO-04,05,06) | Medium | Medium | High; build access |
| P2 | Measure and optimize images/fonts/JS as indicated (SEO-07) | Unknown until measured | Medium | Conditional on lab/field data |
| P3 | Contextual links, research landing/about page, coherent tags | Medium | Medium | Editorial approval |
| P3 | Correct or retire optional llms.txt and favicon if missing (SEO-08,09) | Low | Small | Verify actual URLs |

First implementation PR after verification: canonical URL and metadata foundation. Acceptance: one preferred HTTPS host, tested redirects, one self-canonical per indexable page, sitemap and share URLs aligned, no archived slug regressions, generated HTML tests. Do not change published essay text in this PR. No blanket archive noindex, no paid SEO tools, no speculative AI optimization. Re-measure after deployment and review search data after sufficient collection time.