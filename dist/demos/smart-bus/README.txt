SMART BUS / FLEET MONITORING - STANDALONE DASHBOARD

GET STARTED
1. Extract the entire ZIP into a folder you can write to.
2. Open index.html in a current Chrome, Edge, Firefox or Safari browser.
3. The dashboard immediately generates example readings for three virtual buses.

No installation, Python, server, login or internet connection is required for
demo mode. The five included files belong together in the same folder.

WHAT YOU CAN DO
- Change between normal, overspeed, low energy, high temperature and combined
  scenarios. Mixed mode rotates through these conditions.
- Pause or resume the simulation. Closing the tab stops it.
- Filter the latest 50 readings by status.
- Export retained readings as CSV.
- Reopen the file to retrieve this browser's saved demo history, where supported.

DATA AND PRIVACY
This copy contains no account credentials, saved readings, real service
addresses, personal resource identifiers, or connection to the original project.
Demo mode makes no network requests. Example readings are generated in JavaScript
and kept in this browser only. Up to 1,000 readings are retained. The latest 50
are displayed; the fleet overview shows the latest reading for each bus.

Browser storage for local files can vary by browser or private-browsing settings.
If persistent storage is unavailable, the demo still works in memory; export CSV
before closing the tab to keep your readings. Other tabs or other browsers can
have their own independent histories. Background tabs may update more slowly
because browsers throttle timers.

DEMO RULES
Speed: WARNING above 60 km/h; CRITICAL above 80 km/h.
Energy: WARNING at or below 20%; CRITICAL at or below 10%.
Temperature: WARNING above 100 C; CRITICAL above 110 C.
The highest active severity determines the record status; all alerts are kept.
These are demonstration settings, not validated vehicle safety limits.

FILES
index.html - Page structure.
styles.css - Colours, typography, layout and responsive styling.
app.js - Browser demo, rendering, filters, CSV export and optional API adapter.
config.js - Demo/API mode and update interval. Contains no service address.
README.txt - These instructions.

OPTIONAL: CONNECT YOUR OWN BACKEND
Build and deploy your own backend separately. This ZIP does not create resources,
include backend code, or connect to any existing account.

Set config.js mode to "api" and apiBase to your own HTTPS base URL, with no path
or query parameters. The dashboard then reads:
  GET /api/readings?limit=50

The response must be a JSON object with a "readings" array, for example:
{
  "readings": [
    {
      "bus_id": "BUS-001",
      "speed": 85,
      "energy": 15,
      "temperature": 105,
      "status": "CRITICAL",
      "alerts": ["CRITICAL_OVERSPEED", "LOW_ENERGY", "HIGH_TEMPERATURE"],
      "timestamp": "2026-01-01T12:00:00Z"
    }
  ]
}

Known bus IDs: BUS-001, BUS-002 and BUS-003. Numeric input ranges: speed 0-200,
energy 0-100, temperature -40 to 200. Status: NORMAL, WARNING or CRITICAL.
An optional "buses" array with the same record format can supply the latest
record per bus when it is outside the 50-record window.

In API mode, your backend supplies status and alerts; the dashboard does not
replace those values with demo rules. Simulator controls are hidden. Data export
includes the records currently loaded. Demo history is kept separate.

Host the frontend on your own web server when connecting an API, and configure
your backend to allow its frontend origin (CORS). Local-file origin restrictions
vary by browser. Keep secrets in your own backend; config.js is public browser
code. The supplied adapter sends no credentials. Protected backends need your
own authentication or server-side proxy integration.
