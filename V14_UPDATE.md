# SafeHer Ride V14 — Emergency Assistance

Based on V13; existing account, booking and payment workflows retained.

- Passenger and driver SOS opens assistance options even before a ride.
- Police 15 and Rescue 1122 use explicit `tel:` links. A compatible phone dialer is required. Use real emergency numbers only in genuine emergencies; never call as a test.
- A trusted Pakistani mobile number can be entered or selected from valid local demo contacts; verify it before calling. Temporary input is not stored by the emergency panel.
- GPS is requested only on button press. Coordinates and estimated accuracy are previewed; a separate user action opens WhatsApp with a one-time map link. The user chooses a recipient and sends manually. GPS is not stored by this panel. Permission denial offers a manual landmark fallback.
- Existing local simulated SOS record and admin notification remain available. No monitored dispatch, automatic message, real-time remote tracking or delivery guarantee.
- Police and rescue numbers verified against https://www.kppolice.gov.pk/phone-directory.php (December 2026). The prototype targets Pakistan; use the appropriate local service when elsewhere.

## Test scope
19 grouped Chromium DOM tests passed with mocked storage, sessions, network and geolocation. No unexpected JavaScript errors. Mobile modal checked at 390px. Dialer links and WhatsApp URL generation checked without making calls or sending messages. Real mobile dialer, GPS, external WhatsApp handoff, HTTP navigation and cross-device delivery were not tested.

## Deploy
Upload all files in this ZIP to the existing repository root, replacing existing versions. GitHub Pages uses HTTPS, required for most browser geolocation implementations. Refresh after deployment. Commit title: V14 - Add Emergency Assistance and Location Sharing.
