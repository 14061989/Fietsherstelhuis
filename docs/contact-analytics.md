# Contact-click analytics (GA4)
Status: prepared, not active. The measurement ID in contact-analytics.js is intentionally empty.

Activation:
1. Create/select the website GA4 property and web data stream at https://analytics.google.com/; copy its G- measurement ID.
2. Review privacy notice, consent implementation and GA4 property settings before activation. Analytics loads only after opt-in. Ad storage, ad user data and ad personalisation remain denied. Do not enable advertising features.
3. Disable enhanced measurement (especially automatic outbound click tracking) to avoid sending full contact link destinations or duplicated automatic events.
4. Insert actual measurement ID into FHN_GA4_ID in contact-analytics.js.
5. Verify Tag Assistant and GA4 Realtime/DebugView with granted, denied and withdrawn consent. Check all three contact links on mobile and desktop. Navigation is never prevented by the script.
6. Mark whatsapp_click, phone_click and email_click as key events in GA4. Optionally register contact_placement as an event-scoped custom dimension. Events measure clicks, not successfully sent messages, completed calls or paid bookings.

No analytics requests are sent while the ID is empty. The consent interface is shown only when configured. The custom contact handler sends event names, page path and broad placement, never contact destinations or message content. Actual GA4 behaviour depends on property settings. Keep the existing review widget in scope when reviewing privacy.
