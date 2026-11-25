# Simple Unmark

Simple Unmark is a web app created by Vladimir Haltakov and Creafex Lab for cleaning AI-generated text in one automatic flow.

- Canonical website: https://simpleunmark.com/
- Company: https://creafexlab.com/
- Creator: https://haltakov.com/

## What it does

Every clean combines two different mechanisms:

1. It removes hidden Unicode controls and formatting artifacts, including zero-width characters, unusual spacing, and direction controls.
2. It thoroughly rewrites syntax, clause order, sentence boundaries, transitions, and vocabulary to reduce probabilistic token-choice watermark patterns such as SynthID Text and textGrain.

Hidden characters can be removed exactly. Statistical text watermarks are spread across wording choices rather than stored in one removable character, so they require a fresh phrasing distribution. The rewrite is designed to preserve meaning, facts, numbers, proper nouns, tone, and intent, but important text should still be reviewed.

No product can guarantee a result against every current or future detector.

## Privacy and access

- In private mode, the default, neither submitted text nor rewritten output is saved in the database or analytics. Optional Confidential mode encrypts the text in the browser for a verified trusted execution environment.
- Account usage records store counts and credit activity, not the submitted text.
- Guests can make three free cleans of up to 100 words each.
- New accounts include ten starter credits and can clean up to 5,000 words per request.
- Paid use is credit-based with no subscription, and unused credits do not expire.
- A separate free browser-only inspector can identify and remove supported invisible characters without uploading text.
