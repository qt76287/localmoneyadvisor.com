# LMA Trust Funnel — Project TODO

## Completed

- [x] Basic menu landing page at / (entry point with links to services)
- [x] Advertorial landing page at /trust-protection (Broadsheet editorial style)
- [x] Asset Protection Trust quote page at /trust-quote
- [x] LPA landing page at /lasting-power-of-attorney-guide
- [x] Financial Adviser Review page at /free-adviser-review
- [x] Full-stack upgrade (tRPC + Express + MySQL/TiDB)
- [x] Twilio Verify SMS OTP on /free-adviser-review form (Step 4)
- [x] Concern selector (up to 3 selections, checkbox-style) as Step 1
- [x] Lead grading logic (A/B/C based on asset values)
- [x] Form header "Your Financial Health Check", CTA "Start My Health Check"
- [x] Mobile form positioned before "How It Works" section
- [x] HubSpot field verification via MCP (all form_lma_fa_* fields confirmed)
- [x] leadsRouter.ts — tRPC mutation POSTing to HubSpot Forms API
- [x] AdviserReviewPage.tsx wired to trpc.leads.submitAdviserReview mutation
- [x] Live test submission verified in HubSpot (both test contacts landed with all fields)

## Remaining

- [ ] Create HubSpot forms for LPA (/lasting-power-of-attorney-guide) and Trust (/trust-quote) pages
- [ ] Wire LPA form to HubSpot (leadset: lma_lpa_guide, funnel_source: LMA Lander - LPA, lead_type: LPA)
- [ ] Wire Trust quote form to HubSpot (leadset: lma_trust_quote, funnel_source: LMA Lander - Trust, lead_type: Trust / Asset Protection)
- [ ] Add Twilio OTP verification to LPA and Trust forms
- [ ] Add lead_submissions database table (drizzle/schema.ts) for audit trail
- [ ] Add Meta Pixel and Google Tag Manager to index.html
- [ ] Add sticky mobile CTA bar on /free-adviser-review
- [ ] Delete test submissions from HubSpot (test.submission@, test2.submission@)
