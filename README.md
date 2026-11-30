# The Continental Hotel

A fictional luxury hotel website inspired by John Wick, originally developed as a web design and programming project. It demonstrates responsive HTML, CSS and vanilla JavaScript.

**Live site:** https://chhetriarun999.github.io/thecontinentalhotel/

## Features

- Responsive homepage, three room detail pages, services and suite gallery.
- Booking estimate with room selection, check-in/check-out dates, guest counts and optional demo requests.
- Nightly rates, fixed illustrative local tax and a 10% coupon (SAVE10 or ARUN).
- Form labels, keyboard focus, skip link and status messages.
- Interactive demo login and checkout using public sample credentials and intentionally invalid payment details.
- Original reference suite video with viewport-triggered muted playback, offscreen pausing, looping and native controls. Reduced-motion settings are respected.
- Eight hotel service cards in a balanced responsive grid, with aligned room cards and compact sections.

## Project structure

```text
index.html                  # Homepage and booking form
king-room.html              # King room
queen-room.html             # Queen room
presidential-suite.html     # Presidential suite
booking.html                # Booking estimate
confirmation.html           # Demo confirmation
login.html / register.html  # Account demos
assets/
  css/                      # Shared and page-specific styles
  js/                       # Booking logic and page behavior
  images/                   # Used hotel imagery
  videos/                   # Original suite tour
docs/demo-credentials.txt  # Public sample inputs only
tests/                      # Node-based tests
.github/workflows/          # GitHub Pages deployment
```

The previous homepage URL (`Hotel-main-page.html`) is retained as a small redirect so the existing portfolio link still works. Other legacy page URLs are replaced with the clean names above.

## Run locally

From the repository root:

```sh
python -m http.server 8000
```

Visit http://localhost:8000. A local HTTP server is required for JavaScript modules.

## Tests

With Node.js 20 or later:

```sh
node --test tests/*.test.mjs
```

Manual checks: phone/tablet/desktop widths, equal card heights, video starts in view and pauses offscreen; keyboard navigation; each room's booking link; valid/invalid/cleared coupons; direct invalid checkout URLs; confirmation.

## Scope and limitations

This is an educational front-end demonstration, not an operating hotel. Prices and taxes are illustrative. Public sample credentials are documented in [docs/demo-credentials.txt](docs/demo-credentials.txt). Only the exact sample values are accepted locally; user input is never saved or transmitted. No real authentication, payment processing, database or live inventory is implemented. Optional demo requests remain in tab-scoped session storage until checkout; do not enter personal information. The existing Google Analytics tag is retained on marketing pages only. Confirm analytics/privacy configuration before production use.

Existing hotel imagery is retained where used. Original image ownership and reuse permissions have not been verified; replace any imagery lacking permission before public or commercial use. Unrelated coursework is removed from the working tree, not Git history. The original Atlantis, The Palm tour is retained as explicitly labeled reference footage at the project owner’s request. Reuse permission is not verified; obtain permission or substitute authorized footage before publishing.

Organization references: [HTML5 Boilerplate](https://github.com/h5bp/html5-boilerplate) and [Start Bootstrap Agency](https://github.com/StartBootstrap/startbootstrap-agency). No template code was copied.
