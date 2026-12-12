# Firasta Safar — project rules

@AGENTS.md

## Workflow

- Read `PROJECT_BRIEF.md` before every task.
- Also read PACKAGES_ADDENDUM.md. It extends PROJECT_BRIEF.md and wins where they conflict.
- Build only the phase I ask for, then run `npm run build`, summarize what was done, and stop.
- Do not add new dependencies without asking me.

## Brand

- Brand: **Firasta Safar**, tagline **"Travel Beyond Borders."**
- Colors, fonts and logo rules are in Section 2 of `PROJECT_BRIEF.md`.
- Define brand colors once as Tailwind theme tokens. Never hardcode hex values in components.
- Never modify, recreate or recolor the official logo (it lives in `public/brand/`).
- The header is white with a subtle shadow: nav links in Charcoal, Ocean Blue for hover and the active page, red Enquire Now button.
- The logo always sits on a light background. On blue or dark sections (footer, banners) put it in a white rounded container. The current logo file has a white wordmark, so until the official dark-text version is set in `siteConfig.logo.onLightSrc`, it is shown in a small Charcoal badge instead.

## Code

- Keep all mock data in a `/data` folder, separate from UI code.
- Never commit secrets or `.env` files.
