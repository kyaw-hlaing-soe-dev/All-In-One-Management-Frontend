# Landing Page Journey

This note records the user-facing journey and the visible implementation milestones for the public landing page. It complements [project overview](project-overview.md), which describes product scope, and [progress tracker](progress-tracker.md), which records project-wide verified status.

## Visitor journey

1. **Arrive at the homepage.** The page opens in Myanmar by default and provides a language switch for English and Myanmar. The selected language is remembered between visits.
2. **Understand the offer.** The hero introduces the inventory and social selling workflow, followed by clear actions to start or explore features.
3. **See the product in use.** The interactive demo pairs a black tee with its available quantity and activity log. A counter sale reduces the count, adding to a cart leaves it unchanged, and confirming the Telegram order reduces it again.
4. **Explore feature examples.** Visitors select inventory, Telegram, or payment examples and read the matching description. Supporting images have descriptive alternative text.
5. **Review the workflow and plans.** The page explains the shared sales and stock story, presents plan information, and answers common questions.
6. **Continue into the product.** Visitors can open the local demo dashboard or go to sign in from the navigation and footer.

## Implementation milestones

- The landing page and replayable stock demo were migrated into `src/features/landing/` as part of the standalone frontend foundation. English and Myanmar content is held in `src/features/landing/data/landing-copy.ts`.
- A prior project check recorded both languages, stock transitions and replay, language persistence after reload, and no horizontal overflow at 375 px and 1280 px. See [progress tracker](progress-tracker.md) for the historical verification record.
- The dashboard preview was refined after feedback that it looked like a square. Its screen now has a separate CSS laptop base in `src/features/landing/landing.css`.

## Current visual checks

The laptop silhouette adjustment is recorded as implemented, but has not yet been visually checked at desktop and mobile widths. The progress tracker should be updated with the actual result after that review; do not treat historical checks as verification of this latest change.
