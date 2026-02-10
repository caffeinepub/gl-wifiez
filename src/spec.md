# Specification

## Summary
**Goal:** Build the gl.wifiez single-screen dashboard to collect user-provided Wi‑Fi details and track signal strength readings over time, with a black + blue/purple gradient sparkle aesthetic.

**Planned changes:**
- Create a cohesive dashboard UI (black background, blue/purple gradient accents, ✦ sparkles) showing the app title “gl.wifiez” and keeping all UI text in English.
- Add a “Current Wi‑Fi” section that displays only user-entered SSID and signal strength, including clear on-screen copy that the browser cannot automatically read Wi‑Fi details or passwords.
- Add a “Network Strength Viewer” with a form to submit SSID + numeric strength (validated range) and a visualization of the latest reading plus a history view.
- Implement a Motoko backend to persist readings per caller principal, with methods to add, list, and clear readings (including timestamps) and ensure per-user data isolation.
- Connect the UI to the backend via existing Internet Identity authentication and React Query, including loading/empty/error states and graceful signed-out handling.
- Add and reference generated static sparkle and app icon assets from `frontend/public/assets/generated` (no backend image serving).

**User-visible outcome:** Users can sign in, enter their Wi‑Fi SSID and signal strength readings, see the latest strength visualized with a history of past entries, and clear their saved readings—within a consistent black/gradient sparkle-themed gl.wifiez dashboard that clearly states it does not auto-detect Wi‑Fi info.
