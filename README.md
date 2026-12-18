# Colorado-Warriors-Hockey-Organization-
New Redesign for the Colorado Warriors

## Contact form

The Get Involved form uses FormSubmit's standard POST flow, reCAPTCHA and
automatic response. Something else goes to Admin with Hockey
Operations copied; Volunteering goes to Business Operations; Sponsoring and
Donating go to Fundraising. The routing is configured in `contact-form.js`.

Before launch, submit a test for each of the three primary recipient addresses
from the deployed site and have each recipient activate the form using the
FormSubmit activation email. Then test all four choices with a real email address:
confirm each recipient (including Hockey Operations for Something else) receives
the right message, and the sender receives the automatic reply.
Complete any verification prompted by FormSubmit. Check spam folders if needed.
The form needs JavaScript to route messages; without it, visitors can use the
email link on the page.

## Player intake

The Play page links to `player-intake.html`. Its responses, including
disability-related information, are processed by FormSubmit and emailed to
Recruiter with Hockey Operations copied. JavaScript enforces the conditional
discharge explanation and the eligibility selection; without it, visitors can
email Recruiter for assistance. Activate the Recruiter address with FormSubmit,
then test the form from the deployed site using only non-sensitive test data.
Complete any FormSubmit verification and confirm delivery to both recipients;
check spam if needed.

## Adding gallery photos

In `photos.html`, add a `figure` inside `.gallery` with the appropriate
`data-category` (`on-the-ice`, `community` for Events, `community-service`,
`tournaments`, or `locker-room`). Follow the
existing on-ice photos: wrap an `img` in
an `<a class="gallery-photo">` linking to the full-size image, and add a
descriptive `alt` and accessible link label. Captions are not displayed;
the viewer groups photos by category, even when the All filter is selected.

## Footer details

Replace the EIN and tax forms placeholders in the shared footer in `main.js`
when the accurate EIN and tax forms link are available.

## Adding shop logos

Save each logo in the `image` folder. In `support.html`, find the matching
`shop-logo-placeholder` and replace its `<div>` with an image, for example:

```html
<img class="shop-logo" src="image/squadlocker-logo.png" alt="SquadLocker">
```

Use the actual file name and a suitable alt text for each store.

## Updating season events

Edit the events in `support.html` inside `#season-events`, in the intended
display order. Each event's `data-end` uses `YYYY-MM-DD`; it is the last day
the event should appear in "Coming up next" (use the end of the month or date
range for an undated event). The first three events whose end dates have not
passed in Colorado are displayed automatically. The complete season stays
available under "View full season". Update or remove tentative events as
details are confirmed, and replace the season list when the calendar changes.

## Updating the sponsorship package

Replace the PDF in `documents` and update its links, season and contact details
in `sponsorship.html` when a new packet is available. The current packet lists
a different email address, so the page directs inquiries to the fundraising
address supplied for the website.
