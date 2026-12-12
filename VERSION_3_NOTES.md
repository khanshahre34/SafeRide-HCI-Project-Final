# SafeHer Ride 3.0 — HCI prototype

Open Website/index.html through VS Code Live Server, not as a file:// URL. Choose Passenger, Driver, Admin, or Trusted Contact on the landing page. Each has a separate demo entry page and dashboard URL. Use Exit demo portal to return. These pages are not authenticated or access-controlled; all share local fictional records.

## Changes
- Back button and browser history for dashboard sections; dialogs have Close and Escape. Booking draft persists in session storage when navigating to Safety Center and back. Ride stage changes are intentional and cannot be undone by Back; use Edit/Cancel where offered.
- Keyboard-accessible local autocomplete for 20 sample Islamabad/Rawalpindi locations, with approximate coordinates. Unknown addresses can be entered manually or chosen via map pins. No global live autocomplete service is connected.
- Map tile requests are skipped for file://. HTTP tile failures remove the blocked tile layer and leave a plain coordinate map, with visible recovery instructions. Online OpenStreetMap tiles remain subject to provider availability/policy. OSRM route estimates and GPS require internet/permission; no guarantee of availability. Location coordinates are sent to the public routing service when requesting a route.
- Existing booking, female-driver preference, sample driver verification, fare offers, consented local trip sharing, SOS simulation, reporting, analytics, and accessibility controls retained.

## Test checklist (manual)
1. Start passenger portal and type G-11 in Destination; choose a suggestion using click or Arrow Down / Enter. Try Riphah in Pickup.
2. Open Manage contacts, then Back. Check that the booking draft remains. Try browser Back too.
3. Choose two different locations, request a ride, compare offers, confirm, simulate driver arrival, test incorrect PIN and then correct PIN. Finish and rate.
4. Exit to landing; open driver and admin separately. Submit only fictional checklist evidence, approve through admin, then test driver availability and counteroffer. 
5. Add a fictional trusted contact, enable sharing on a ride, open the tracking portal; pause sharing and confirm trip details disappear.
6. Test SOS/report and admin resolution, keyboard navigation, contrast/text size, narrow mobile viewport.
7. Test maps over HTTP with internet and with tiles blocked; manual booking must remain usable.

## Verification
JavaScript syntax checked using Node. Chromium end-to-end test attempted but local navigation was blocked by environment policy (ERR_BLOCKED_BY_ADMINISTRATOR). No claim of passing browser, network, or real-user testing. Prior HCI portfolio, slides and testing materials are retained as draft research artifacts and still require updates with actual feedback and current screenshots.
