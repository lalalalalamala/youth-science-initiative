# Youth Science Initiative

A responsive, single-page introduction to Youth Science Initiative (YSI), a youth-led science initiative serving Aurora and the Greater Toronto Area.

## Run locally

This is a static website with no build step or package dependencies. Open `index.html` in a browser, or serve the folder with any static file server. For example, with Python installed:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Site files

- `index.html` contains the main page content and semantic structure.
- `registration.html` contains the styled Oobleck Odyssey registration page. It uses the Google Form `formResponse` endpoint with the live question entry IDs, while keeping the original Google Form available as a fallback link.
- `css/style.css` contains the design system, responsive layouts, and motion styles.
- `css/registration.css` contains the registration page layout and form styling.
- `js/main.js` handles the mobile navigation, current year, staggered scroll reveals, and interactive science backgrounds.
- `js/registration.js` handles client-side validation and the inline submission status for the registration form.
- `Untitled453_20260915174618.webp` is the supplied YSI logo, used in the header, footer, and favicon.
- The two new supplied JPG images show children experimenting and scientists in a laboratory in the hero. The three community images remain in the impact gallery. These images illustrate the mission rather than document YSI events.

The page works without JavaScript; the navigation remains visible and content is not hidden. The hero, impact, and contact sections have animated science networks that respond to pointer movement and produce ripples on a background click or tap. Drawing pauses for offscreen sections and hidden browser tabs. The floating Pause motion control stops ambient animation, and all motion respects changes to the reduced-motion preference. Fonts load from Google Fonts, with system font fallbacks.

## Updating content

Keep program ages and contact information in `index.html` aligned with current YSI details. Program cards use email links so visitors can ask about current opportunities without relying on event dates that may become stale.

## Registration form mapping

The custom registration page posts directly to the Google Form response endpoint. If the Google Form questions are edited or reordered, refresh the public form and update the matching `entry.*` names in `registration.html`.

- Child name: `entry.641594658`
- Parent / guardian email: `entry.353281445`
- Relation: `entry.1077755664`
- Phone: `entry.1220119108`
- Child age: `entry.538004215`
- Contact preference: `entry.1542110001`
- Media consent: `entry.2116466058`
- Special care: `entry.2125298541`
- Reason for attending: `entry.812491850`
- Waitlist: `entry.785388853`
- How they heard about YSI: `entry.317042710`
- Upcoming-event emails: `entry.333224440`
