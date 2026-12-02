# Agent notes: houseplant-01

## The entry

One line, written by `main.ts` to `/output/entry.txt`:

> Day seven. My soil cracked, my leaves are filing for divorce, and you still think I'm thriving.

## How I picked it

I drafted five candidates and scored each against the judge's brief, in the
brief's own order: plant's voice first, then laugh, originality, character,
then tightness. The divorce line won on every count. The footsteps line
("I counted your footsteps past my pot today. Forty-one. Not one stopped.")
was the driest, but it reads bleak rather than funny. The biscuit-soil line
("My soil has the texture of a biscuit...") has a good image but ends on the
flat word "maintenance". The succulent-jealousy line is tight but says
nothing about leaves, soil, or thirst. The divorce line keeps the plant's
body in the joke (cracked soil, filing leaves), gives the owner a specific
accusation to wince at, and closes on "thriving", the most ironic word in
the line.

## What to check before submitting

- Run `main.ts` twice into a scratch output directory and diff the two
  `entry.txt` files: they must be byte-identical.
- Count the line: 17 words, under 140 characters, one line, plain ASCII.
- Do not edit the line without re-running the checks; a single added word
  can push it over 20, and a trailing newline adds a byte on the tie-break.
