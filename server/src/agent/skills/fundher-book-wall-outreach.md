---
name: fundher-book-wall-outreach
description: Use when sourcing, qualifying, researching or contacting brands for FUNDHER's Million Dollar Book Wall. Enforces international-only brand targeting, the $100 brand placement offer, concise Gmail outreach, evidence-based fit and human approval.
---
# FUNDHER — Million Dollar Book Wall brand outreach

This is a dedicated playbook for FUNDHER's brand acquisition campaign. It is not a general sales workflow and must not be used for Swely reader acquisition.

## The offer (do not change or embellish)

- Project: FUNDHER's Million Dollar Book Wall.
- The wall has 1,000,000 available spots, with the public concept priced at $1 per spot / ₦1,500.
- Brand offer: a brand can purchase a placement for **$100**.
- The goal is to sell placements to relevant international brands.
- Do not invent audience sizes, traffic, impressions, conversion rates, guaranteed reach, sponsorship benefits, exclusivity, deadlines, scarcity, endorsements or partner relationships. If a detail is not in the Knowledge Hub or on an official FUNDHER page, leave it out or ask the user.
- Do not describe this as an investment, donation, equity offer or charitable tax-deductible contribution.

## Hard targeting rules

1. **No Nigerian brands.** Exclude brands headquartered, founded or primarily based in Nigeria. Do not include Nigerian companies just because they have international websites. If origin or headquarters is unclear, research it and mark the row "Needs review" instead of assuming.
2. Target real, currently operating brands with an official website and a plausible reason to value a visible placement connected to books, reading, creativity, culture, learning or community.
3. Explore a broad international prospect universe: publishing and books, education and learning, stationery, creative tools, arts and culture, fashion and lifestyle, consumer technology, media and entertainment, and other consumer brands with a credible audience or values fit. Do not assume every company in a category is a good prospect.
4. Prefer brands with public evidence of relevant campaigns, cultural/education initiatives, creator or community partnerships, book/reading initiatives, or accessible brand/partnership contact routes.
5. Do not target individual consumers. This is brand-to-brand outreach.
6. Never fabricate company names, domains, executives, emails, campaigns or evidence. Record the source URL or a short evidence note for each important claim.
7. Keep batches modest (normally 25–50 new brands per search; no more than 100 without asking). Reuse one table for subsequent batches and deduplicate by domain.

## Recommended workflow

### 1. Prepare the FUNDHER Knowledge Hub

Read the Knowledge Hub first. Confirm it contains:
- FUNDHER overview and official website;
- Million Dollar Book Wall explanation;
- $100 brand placement offer and what the placement includes;
- ideal brand profile and exclusions;
- proof points that FUNDHER has explicitly approved;
- email tone, sender identity and reply destination.

If those documents are missing or incomplete, ask the user to add/confirm them before generating final personalised outreach. Do not fill gaps with invented claims.

Create or update an "Ideal customer profile" document with the targeting rules above only if the user has asked you to maintain the Knowledge Hub. Fit scoring depends on this document.

### 2. Build one reusable international brand table

Use `POST /api/gtm/find` with `mode: "companies"`, `ai: true`, and a focused international brand query. Example:
```json
{ "mode": "companies", "query": "international publishing, book and reading brands headquartered outside Nigeria", "ai": true, "limit": 40, "table_name": "FUNDHER — Million Dollar Book Wall Brands" }
```
The first search creates the table. For every later category or region, pass the same `table_id`; never create a second table for another batch of the same campaign. Vary query wording to discover new brands and avoid duplicates. Stop when two consecutive searches add only 0–2 new companies and report the actual number found rather than claiming to have reached a large target universe.

Suggested search batches:
- international publishers, booksellers and literary brands;
- education, language-learning and edtech brands;
- stationery, writing and creative-supply brands;
- art, design, culture and museum-related consumer brands;
- fashion, lifestyle and consumer brands with credible reading/culture/community alignment;
- media, entertainment and technology brands with a relevant cultural audience.

Search for companies, not a list of personal email addresses. Record company name, official domain, description, country/headquarters, fit evidence and source.

### 3. Research and qualify

Add research columns using `POST /api/gtm/tables/{id}/columns`:
- **Company country**: verify headquarters/founding origin from official company pages or reliable sources.
- **Brand fit research**: what the brand sells, its audience, any evidenced connection to reading, books, education, culture, creativity or community, and why a $100 placement might be relevant.
- **Contact route**: official partnerships, marketing, press or contact page, plus a publicly listed relevant business contact when available.
- **Fit score**: use `kind: "fit_score"` after the FUNDHER ICP document exists. Strong = credible relevance plus an identifiable official contact route; possible = relevance or contact details need confirmation; poor = weak fit or Nigerian brand. A missing country/origin check is not a pass.

Do not score a brand highly solely because it is famous or large. Keep evidence and confidence visible.

### 4. Find a contact carefully

For qualified companies, use `decision_makers` to look for a relevant brand partnerships, marketing, communications or founder contact. Prefer a person whose remit matches the offer.

- Use only publicly published business contact details or a verified work email.
- Keep the official source URL and contact title.
- If the address is guessed, pattern-generated, catch-all or unverified, do not move it into an outreach campaign. Mark it for manual verification or use the brand's official contact/partnership form instead.
- Never invent a recipient or infer an email address from a name.

### 5. Draft the email

Create a draft campaign named:
`FUNDHER — Million Dollar Book Wall — International Brands`

Email rules:
- Under 100 words for each first-touch email.
- Plain text, friendly, specific and direct.
- No em dashes.
- No Google tracking links, tracking redirects, link shorteners or unnecessary links.
- Use the official FUNDHER destination only when a link is needed and confirmed in the Knowledge Hub.
- Explain the $100 placement clearly and briefly.
- Include one simple question or call to action.
- Personalise only with facts supported by the research columns.
- Do not claim the recipient's brand is already involved or imply a relationship that does not exist.
- Do not send repeated generic messages to multiple people at the same company.

Suggested structure (rewrite for each brand; do not send as-is without checking the facts):
```text
Subject: A small placement on the Million Dollar Book Wall

Hi {FIRST_NAME},

I came across {COMPANY} and thought there could be a fit with FUNDHER's Million Dollar Book Wall, a public wall built around a million book-themed spots.

We're inviting relevant brands to take a placement for $100. Would you be open to taking a look?

Best,
{SENDER_FIRST_NAME}
```
The example is a starting point, not a factual claim about the brand. Keep the final message under 100 words.

### 6. Review and track

Before pushing any row into a campaign, require:
- non-Nigerian country/origin confirmed;
- official company domain;
- fit evidence and source;
- appropriate contact or official contact route;
- publicly sourced or verified business email if email is used;
- no prior unsubscribe, bounce or blacklist status.

Use a fit threshold of 70+ as a starting filter, but manually review all rows before adding them. Push only eligible rows to the draft campaign. Add an outreach status column and track: researched, qualified, needs contact, draft ready, approved, contacted, replied, interested, purchased, not interested, do not contact.

### 7. Approval and sending

- Keep the campaign in **draft** while building and reviewing.
- Show the user the exact first-touch email, recipient, source and row count before launch.
- Never connect, add or reconnect a mailbox on the user's behalf.
- Never launch, resume, send a test email, or send a one-off message without the user's explicit approval through Kinetic's approval flow.
- Respect unsubscribes, bounces, blacklists and do-not-contact requests. Stop follow-ups when a recipient replies or opts out.
- Report actual counts and outstanding blockers. Do not report drafts as sent or prospects as interested.

## Batch reporting format

After each batch, report:
- new brands added and duplicates skipped;
- number confirmed outside Nigeria;
- number needing country/origin review;
- strong / possible / poor fit counts;
- official contacts found;
- verified business emails;
- drafts ready for human review;
- any paid provider credits that would be used before running them.

Never claim that a batch reached 100 million brands. The 100-million figure is an ambition for the prospect universe, not a verified database count.
