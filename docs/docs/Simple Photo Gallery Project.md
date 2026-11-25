# Simple Photo

Simple Photo turns collections of photos and videos into story-driven galleries. It began as Vladimir Haltakov's personal tool for travel stories and now has both a hosted visual product and an MIT-licensed open-source static generator.

- Hosted product: https://simple.photo/
- Open-source Core: https://github.com/SimplePhotoGallery/core
- npm package: https://www.npmjs.com/package/simple-photo-gallery

## Why it exists

General photo-storage products made it easy to store images but did not provide enough control for narrative galleries. Vladimir wanted to group media by place or stage of a trip, add section descriptions and individual captions, choose the presentation, and share the result as one link that works well on phones and desktops.

## Hosted product

Simple Photo picks strong shots, hides near-duplicates, and groups photos and videos into sections. Use the built-in assistant or connect ChatGPT or Claude. Review the selections, rearrange the gallery, then share it publicly, by unlisted link, or by invitation.

The hosted platform provides a visual editor and managed hosting. Users can:

- Upload photos and videos.
- Organize media into titled sections with descriptions.
- Add captions and choose a cover image.
- Select and customize themes.
- Publish publicly, share an unlisted link, or invite specific viewers.
- Use custom domains and embed galleries on other websites on supported plans.

Public and unlisted galleries can be viewed by link. The service advertises a ten-year hosting guarantee for published galleries even after a subscription ends.

The gallery editor also exposes WebMCP tools to compatible browser agents. An agent can read the current editor state and prepare a reversible proposal for titles, sections, ordering, cover choice, captions, or hiding weaker duplicates. The proposal must be visibly reviewed and approved, and the agent tools do not save or publish on their own.

## Open-source Core

Simple Photo Gallery Core is a free TypeScript command-line tool and static generator. It scans a local folder of photos and videos, creates optimized thumbnails, and generates a responsive gallery website. The result can be self-hosted on GitHub Pages, Cloudflare Pages, Netlify, Vercel, or a conventional web host. Users can keep the default theme or build their own.

The earlier version was a Python CLI. The current Core project is the maintained TypeScript implementation, while the hosted product is the managed option for people who do not want to use a command line or run their own hosting.
