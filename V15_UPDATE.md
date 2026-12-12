# SafeHer Ride V15 — Emergency assistance usability
Based on V14, preserving account, booking and payment code.
- Police and Rescue controls now reveal the selected number, device-specific instructions, a copy action and an explicit dialer link. Desktop users no longer depend on an installed telephone handler to receive feedback. No calls are placed automatically.
- Trusted contact input has explicit validation and the same number/copy/dialer workflow.
- GPS errors distinguish denied permission, timeout and unavailable location; a manual landmark message is available when GPS fails. Review, copy or open WhatsApp to manually share. A handoff request is never represented as successful delivery.
- Temporary emergency contact and GPS/landmark inputs are not saved by this panel. Closing clears the panel and invalidates outstanding GPS requests.
- Persistent SOS access, scrollable responsive dialog, sticky Close and accessible status text improve usability on desktop and mobile.
- Simulated admin incident remains separate from actual emergency services.

Testing: 10 grouped emergency DOM checks (5 each on driver desktop and passenger mobile emulation) passed; all JS syntax checks passed. Mocked storage, history, clipboard, sessions, network and GPS were used. Live HTTP navigation was blocked by the environment. No real calls, messages, GPS or external handoffs tested. Other workflow scripts unchanged, but full ride/payment regression suite was not rerun for this release. Use emergency numbers only in genuine emergencies.

Deployment: upload all extracted files to existing GitHub repository root, replacing existing files. Refresh site after deployment. Commit title: V15 - Improve Emergency Assistance and Desktop Call Feedback.
