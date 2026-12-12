# SafeHer Ride V17 — safety and usability refinement

- Trip details: assigned passenger/driver can preview driver name, vehicle, pickup, destination, trip ID, fare and status; manually copy or open a WhatsApp draft with an optional validated Pakistani mobile number. The booking PIN and private phone number are excluded. Recipient number is not persisted. No message is sent automatically; no live tracking is claimed.
- Pickup safety checklist: passenger can save three advisory checks before trip start; mismatch opens cancel, report and emergency assistance actions. This is guidance, not a verified identity check or a mandatory PIN gate.
- Notification center: existing local role-specific messages in one place, session-local read/unread indicator, mark all read, confirmation before clearing that role's notifications. Trip and payment data are not cleared. Identical messages in a capped legacy list may be indistinguishable. No push notification or cross-device delivery.
- Quick start guide: passenger, driver, admin and trusted-contact instructions. Introductory hint can be dismissed for the current tab/account; guide stays available.
- Existing V16 SOS, desktop dialer fallback and one-time GPS/landmark sharing retained. Existing booking, registration and payment scripts unchanged.

## Testing
See V17_TEST_RESULTS.txt. Mocked browser DOM tests use simulated storage, role sessions, clipboard, GPS and network; no real calls, messages, payments or cross-device notifications were sent. Live GitHub deployment and full accessibility audit are not verified. Use fictional data.
