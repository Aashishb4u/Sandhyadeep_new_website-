# Sandhyadeep website rules
- Magenta #B00059 (`.btn`): only the main action (book appointment). Dark bottle green #00331F (`.btn.alt`): all other buttons.
- Solid colour at the top is magenta, at the bottom orange #FF7A00; keep both slim, no large solid blocks. Sidebar stays pink-to-orange shaded.
- Everything has rounded corners: use `--round` / `--round-s`, and the shared pieces in `components/` (`Photos`, `Jumps`, `Fold`, `Ticks`, `Icon`).
- Logo is never recoloured (white). No videos, no footer. Never invent prices, reviews or offers.
- Commit and push straight to `main`; no pull requests. `main` auto-deploys, so build and check before every push.
- Every "Book an Appointment" button opens the booking app (`BOOK` in `lib/data.js`); WhatsApp buttons are for questions.
- Marathi pages use mixed language: technical treatment names in English letters (Hydra Facial, Microblading, PMU) for SEO; everyday words (फेशियल, कोर्स, फी) in Devanagari. Show previews in English.
- Content comes from the old sandhyadeep.in: `content/site.json` (services, courses, FAQs, gallery) and `content/posts.json` (blogs, served at their old `/slug/` address). Copy facts exactly. Batch max 20. The owner approved the Makeup page with bridal prices; do not promote bridal makeup elsewhere. Not offered: HIFU, Cryo Facial, Moroccan Gold Spa. Black Doll and Hollywood Facial are the Carbon Peel.
