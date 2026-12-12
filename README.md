# SafeHer Ride 9 — targeted usability revision

Based on the uploaded Version 8 source. Existing portals and workflow retained. This is an academic frontend simulation, not a production safety service.

## Changes
- Three fictional pre-approved fleet members offer different fares; passengers must explicitly select one. The same driver portal operates the selected fictional identity; it is not an independent multi-driver account system. Registered demo drivers must submit evidence and be approved before sending their own offer. Driver acceptance now sends an offer, rather than assigning the passenger automatically.
- Female-only, prefer female, any verified driver choices on booking and profile. Female-only never automatically changes to a male driver. A labeled demo availability control tests the no-female case.
- Read-only connected progress steps. Driver performs arrival, PIN and completion actions.
- Completed ride opens prominent payment and rating action on passenger home; other passenger pages show pending-payment banner. Driver/admin history records use the shared trip record.
- Phone fields accept the local Pakistani pattern 03 plus nine digits or 923 plus nine digits, with numeric filtering and maximum length inherited from v8. Optional empty profile phone remains allowed.
- Existing 25 approximate local location suggestions remain available without an online search. Search online addresses explicitly calls the Photon public demo geocoder and filters Pakistani results; users choose a result and the existing map/route flow receives its coordinates. Public service availability is not guaranteed. Typed addresses are sent to Photon when the button is clicked; use fictional or public places. Map/routing dependencies and fallback are retained.
- Updated portfolio and screenshots, issue log and targeted test script. Earlier screenshots and test logs are historical.

## Technical verification
`Tests/test_v9.py` exercises actual HTML controls in Chromium using in-memory storage and mocked network responses. It tests the new phone format, preferences, multiple offers, explicit selection, no-female availability, driver PIN and completion, passenger payment and histories. It is not full navigation or human usability testing. Local URL navigation was blocked by the environment. Run the website with Live Server and test real Photon/map/GPS access manually. Old test scripts target earlier workflows and may need adaptation.

## Research and academic limits
The instructor's PDF specifies actual observations, 5–7 interviews, surveys, concept sketches, low-fidelity prototype, formative testing, high-fidelity iteration, summative comparative testing and accessibility checks. The package contains provisional design documentation and research templates, not fabricated results. Confirm HTML is acceptable in place of Figma/XD/Sketch. Native Figma project, human testing, secure authentication, independent driver accounts, remote live tracking, real identity verification, actual payments and dispatch are not implemented.

Online search reference: https://github.com/komoot/photon (public demo server, reasonable use only, availability not guaranteed).
