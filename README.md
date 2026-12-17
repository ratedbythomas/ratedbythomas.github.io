# ratedbythomas.github.io
Rated by Thomas Website

Content conventions: Homepage cities are manually ordered in index.html; bar rankings are Thomas’s subjective city order. Drinks within a bar appear in his preference order and do not get individual scores. Use a venue photo for ranking covers when available and Thomas’s drink photos on review pages. Optional World’s 50 Best metadata belongs in `.review-sub` as muted `.world-50-meta` text after the visit date, using Thomas-supplied historical and/or current ranking only. Do not infer rankings.

World’s 50 Best optional metadata example (only after Thomas supplies the figures): `<span class="world-50-meta">#25 in The World’s 50 Best Bars when visited · Currently #72</span>`. Omit either phrase independently when only one figure is known.

## Pre-launch integrations

The public contact address is set in assets/site-settings.js. The footer and About page use that address.

Analytics is dormant. In Batch 15, extend the consent flow to call
`ratedByThomasIntegrations.enableAnalytics()` only when analytics consent has
been established. Wire consent withdrawal to the Batch 15 consent flow before launch.

The newsletter section is hidden and its Kit script is inside an inert template.
After privacy disclosures and the signup flow are ready, call
`ratedByThomasIntegrations.enableNewsletter()` from the approved activation flow.
Test an actual signup, the confirmation email, and unsubscribe in Kit before launch.
