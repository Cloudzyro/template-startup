# Unslop notes

Pass made with the unslop skill by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0.

## Audit (first build)

Level: light. Built against the skill from the start (no gradient hero, no "Backed by the best" logo wall, no "Trusted by 10,000+", no feature cards with icons), so the first render showed a few signs:

- Hero scene: the mailer floated half over the water instead of standing on the table
- Materials: spec values set in a wide mono at 13px read as heavy code and wrapped ("On standard flow-" / "wrappers")
- Traction and investors: startup templates usually show big unlabeled numbers and real-looking fund logos; here both are marked as sample and placeholder, and the investors are plain names, not logos
- Three equal product cards: kept, since they're the three real formats with the same kind of spec, but the rest of the page avoids equal-card grids (problem as a numbered list, team as a two-column list, jobs as table rows)

None of: gradients, glows, gradient text, emoji, uppercase tracked labels, pill badges above the headline, hover scale, transition-all, looping motion, hype words, heavy weights.

## Direction

- Product: a seed-stage company making food trays, film and mailers from farmed kelp, telling grocers, investors and future hires what it does
- Character: grounded, coastal, plain-spoken
- World: kelp lines off the Cornish coast, a packing table, kraft paper and sea water
- Moments: the hero scene (kelp on a farm line above, the tray of tomatoes and mailer below) and the deep-sea materials section with each format's specs
- Signature: the tide line, a thin wavy rule in kelp brown between the paper sections

## Fixes

- Spacing: sections on 80px (112px on desktop), lists on one 24px row rhythm, hero centered in the first screen
- Color: kraft paper ramp for the page, deep sea teal for the materials band and footer, one darker sea accent for actions and links, kelp brown only for the tide line, bullets and the quote rule
- Copy: headline names the material and the job; traction labels say what each number counts; sample and placeholder content labeled on the page
- Type: Albert Sans 400 and 500, Martian Mono only for traction figures, step and list numbers; spec values back to the sans
- Layout: split hero, text-left splits for problem, team and contact, jobs as rows with team and location columns
- Details and motion: 8px controls, 16px cards; color transitions and a 0.98 press only; mailer moved onto the table

## Screenshots

- screenshot-2: The materials section (Tray, Film and Mailer with specs, then the process)
- screenshot-3: A job page (Materials scientist) with the apply panel
