# SafeHer Ride 2.0
Open index.html using VS Code Live Server. Internet required for Leaflet, OpenStreetMap tiles and public OSRM demo routing. GPS requires browser permission and a secure context (localhost or HTTPS). No API key needed for this prototype. Public services are best-effort; not suitable for production reliance. Manual address booking still works without map access.

## Demonstration
1. Passenger > Safety Center: add a fictional trusted contact. Home: select pickup and destination pins (or type addresses); enable sharing if desired. Compare driver offers, confirm, mark arrival, enter correct PIN, advance simulated ride.
2. Driver > Registration: complete eight sample checks; optionally select fictional files (only filenames saved). Admin > Verification: review and approve. Driver > Dashboard: go online and counteroffer a standard ride request. Passenger accepts counteroffer.
3. Trusted Contact: see shared ride, map route, car and estimated arrival; pause sharing in passenger workspace to hide details. This is same-browser simulation, not remote tracking or SMS.
4. Safety Center: demo SOS, silent SOS, check-in, report. Admin > Reports: resolve and undo resolution; view locally derived analytics.
5. Header: contrast and A+ text. Help & HCI: demonstrate principles, manual fallback and recovery.

## Verification status
Node syntax check passed. Chromium navigation to local server blocked by environment; no complete browser or map network test performed. Actual identity verification, authentication, remote location sharing, emergency dispatch and payment are not implemented. Do not enter real identity documents or personal contact data. GPS/map coordinates may be sent to public routing service. User studies, formative and summative testing and feedback-led iterations remain outstanding.
