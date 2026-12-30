# ratedbythomas.github.io
Rated by Thomas Website

Content conventions: Homepage cities are manually ordered in index.html; bar rankings are Thomas’s subjective city order. Drinks within a bar appear in his preference order and do not get individual scores. Use a venue photo for ranking covers when available and Thomas’s drink photos on review pages. Optional World’s 50 Best metadata belongs in `.review-sub` as muted `.world-50-meta` text after the visit date, using Thomas-supplied historical and/or current ranking only. Do not infer rankings.

World’s 50 Best optional metadata example (only after Thomas supplies the figures): `<span class="world-50-meta">#25 in The World’s 50 Best Bars when visited · Currently #72</span>`. Omit either phrase independently when only one figure is known.

## Batch 15 release and activation

Run `python3 generate-sitemap.py` when canonical pages change. The sitemap intentionally
omits lastmod dates, the error page and the legacy duplicate upload directory.

The public contact address and Analytics activation switch are in `assets/privacy-controls-v2.js`. Analytics remains off. The homepage and About page load the published Kit form independently of Analytics consent. The
Cookie Settings control works independently. Bump the script version in all pages
when deploying changes to the switches. Update the privacy policy to reflect the
enabled features and increment the consent storage key if disclosures or purposes change.

### Analytics

1. In Admin → Data collection and modification, check Google Signals and user-provided
   data collection are off. Verify advertising personalization is off everywhere.
   In Data retention, save 14 months and turn off reset on new activity.
2. In Data streams → Rated By Thomas → Enhanced measurement, verify Form interactions
   is off. Turn off automatic outbound clicks and site search before activation.
   Those events can read raw URL parameters or destinations. They are unnecessary
   for the current site, which has no search. Keep page views enabled and avoid
   browser-history measurement for this traditional multi-page site. Check other
   enabled events against the approved setup.
3. In the stream's Redact data settings, verify email redaction and add query names
   `email`, `email_address`, `firstname`, `lastname`, `name`, `subscriber_id`,
   `token`, `confirmation_token`, `ck_subscriber_id` and `ck_confirmation_token`
   as defense in depth. Do not redact legitimate UTM names in the dashboard.
   The current website tag deliberately sends canonical page URLs and origin-only referrers.
4. Thomas reviews the implementation and completes the User Data Collection
   Acknowledgement. After sign-off, set `analyticsReady` to true in a separate
   release. Verify Realtime and network requests for accepted, declined and
   withdrawn consent, and one page view per document.

### Newsletter

The published Kit form e23b220add (10344809) is embedded on the homepage and About
page. The subscription, reCAPTCHA, confirmation email and double opt-in process
are handled by Kit. Keep the configured in-place success message and required
provider branding. Do not enable creator recommendations. Test the embedded flow
with an address you control and verify delivery, confirmation, dashboard status,
unsubscribe, and any post-submit recommendations. Standalone Kit tests have been
confirmed by Thomas. Embedded delivery testing remains a separate final check.

The site listens for Kit's successful-submission event without reading its detail.
It queues newsletter_signup only when Analytics is enabled and consent is accepted,
with form_id and pending_confirmation status only. Kit is the source of confirmed
subscriber counts. No button-click tracking or subscriber identifiers are sent.

### Search Console

Submit `https://ratedbythomas.com/sitemap.xml`. Inspect and request indexing for the
home page, then inspect a representative city and bar review. Monitor sitemap
processing. Link Search Console after Analytics is active.
