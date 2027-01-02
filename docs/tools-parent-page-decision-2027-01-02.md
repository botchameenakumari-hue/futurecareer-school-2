# Where calculators, tools and assessments live (decision, 2 January 2027)

## The question

The owner asked whether calculators and assessments should stay under `/blog/`, move to a more fitting existing parent, or get a new parent page.

## What we found

- **Assessments** already have a proper parent: `/services/assessments/` (a real hub, linked from the main navigation). They stay there.
- **36 tools** already lived at `/tools/<slug>/`, but `/tools/` itself did not exist. Their breadcrumbs pointed to Career resources, which did not list them. Five had no internal link at all, and most had one or two.
- **About 190 blog posts** carried a tool. For 38 of them the tool *is* the page: the slug and title name a calculator, tracker, planner, generator or test (for example `freelance-hourly-rate-calculator-india`). The other 150 or so are advice articles with a small helper inside (a message builder, a checklist).
- Career resources listed only 62 of the tool pages, by hand.

## Decision

1. **New parent page `/tools/` ("Free tools")**: one hub grouped by topic, linked from the main navigation, the mobile menu, the footer and Career resources. It is the breadcrumb parent of every tool page.
2. **Move the 38 tool-first blog pages to `/tools/<slug>/`** (same slug), each with a permanent one-hop 301 from the old URL. Search intent for "X calculator" is to use a tool, and a dedicated tools section is how most calculator sites are organised. These pages were published in December 2026, so little ranking history is at risk, and now is the cheapest moment to move them.
3. **Keep the ~150 advice articles with a helper in `/blog/`**. Their search intent is a situation or a question ("client not paying, what to do"), which is what the blog answers. The `/tools/` hub lists them under "Helpers inside our guides", so they gain a link without moving.
4. **Assessments stay at `/services/assessments/`.** Quick tool-style tests from the blog (for example the business scalability test) moved with the calculators, because they run on the tool code, not the assessment engine.
5. **Topical links are kept**: each blog category hub now shows "Free calculators for this topic" with the moved tools, and the moved pages keep their category's related reading and call to action.

## How it works in the code

- `src/config/toolPages.ts`: the topic list, the catalogue shown on `/tools/`, the moved pages with their dates (`MOVED_TOOL_PAGES`), and the blog guides that carry a helper (`GUIDE_HELPER_PAGES`). Add new tools here.
- `src/pages/tools/index.astro`: the hub.
- Moved pages: `src/pages/tools/<slug>/index.astro`, still on `BlogPostLayout` with `section="tools"`. That switches the breadcrumb to Home > Free tools, the schema to WebPage plus WebApplication, and reads dates from `toolPages.ts`.
- Redirects: `src/pages/blog/[category]/[slug]/index.astro` writes a redirect page for each moved URL. `integrations/htaccess-redirects.mjs` turns each one into a real 301 in `.htaccess` at build time.
- Sitemap: `/tools/` and the moved pages are in `LIVE_INDEXABLE_ROUTES` (`src/config/site.ts`); `lastmod` comes from `toolPages.ts`.
- `scripts/check-blog-updated-dates.mjs` still covers blog articles only. When a moved tool page is rewritten, add `updatedAtISO` to its entry in `toolPages.ts` by hand.

## After deploying

In Search Console, submit the sitemap again and inspect `/tools/` and a few moved URLs. Expect the old URLs to drop out over a few weeks as Google follows the redirects.
