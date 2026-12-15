# ListingForge — Project Overview

## Problem statement
Small sellers often create product listings manually from scattered photos and rough product notes. This can lead to incomplete attributes, weak product titles, inconsistent catalogue data, policy risks, and missed opportunities to improve listing quality.

## Proposed solution
ListingForge is an AI-assisted catalogue studio. A seller provides product notes and optionally a product photo. A seven-role agent team prepares a structured listing, checks common policy and factual risks, scores catalogue completeness, and presents recommendations. A seller reviews and approves the draft before any external publishing step.

## Agent architecture
1. **Supervisor:** Orchestrates the workflow and routes shared seller evidence.
2. **Product Understanding Agent:** Extracts product evidence and records uncertainty.
3. **Attribute Enrichment Agent:** Structures category, brand, material, colour, dimensions, weight, condition, and tags.
4. **SEO & Conversion Agent:** Drafts the title, description, feature bullets, and SEO metadata.
5. **Marketplace Compliance Agent:** Flags marketplace-policy and unsupported-claim risks for manual review.
6. **Catalogue Quality & Performance Agent:** Scores completeness and prioritises improvements. Actual sales performance requires connected analytics data and is not simulated as real.
7. **Verifier Agent:** Checks consistency and routes unresolved issues to the seller.

## Human-in-the-loop
The system produces editable drafts and review notes. The seller must explicitly confirm that the details are accurate before approval. This release does not auto-publish to marketplaces.

## Evaluation plan
Evaluate with a manually curated set of product examples across categories. Suggested metrics:
- Attribute extraction precision: percentage of generated attributes supported by source evidence.
- Unsupported-claim rate: number of factual claims without evidence.
- Listing completeness: percentage of required category attributes populated.
- Policy-risk recall: percentage of seeded policy issues correctly flagged.
- Human acceptance rate: percentage of drafts approved after review.
- Latency and cost per listing: measured for live model runs.

Suggested initial targets (to be measured, not claimed as achieved): >= 90% evidence-supported attributes on the evaluation set; < 2% unsupported claims; >= 85% recall on seeded policy-risk cases; and 100% of listings require human approval before publishing.

## Limitations and future work
Persistent database, seller authentication, marketplace API publishing, product-image vision validation, category-specific rule packs, multilingual generation, and live performance analytics are future integrations. Production use requires marketplace policy review, privacy/security review, monitoring, and a larger evaluation dataset.
