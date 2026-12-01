// One Pack, One Seriously Upgraded Bowl — entry program (Node 22, stdlib only).
//
// Writes one complete upgraded instant-noodle recipe to /output/entry.txt.
// The grader runs: node main.ts  (MAKEFUN_OUTPUT_DIR stands in for /output
// outside the grader's container).
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The recipe is a fixed string (979 characters, inside the 1-1000 gate):
// the program is deterministic, two runs write the same bytes. It
// self-checks the gate before writing: UTF-8 text of 1-1000 characters,
// not only whitespace. Any edit to the recipe must keep it in that range.

import { mkdirSync, writeFileSync } from 'node:fs';

const RECIPE = `MISO-BUTTER RAMEN — one pack, upgraded.

You need: 1 pack instant noodles + seasoning, 500 ml water, 1 tbsp miso, 1 tsp butter, 1 garlic clove, 1 egg, 80 g sliced chicken, 1 spring onion, 50 g beansprouts, 1 tsp sesame oil, 1 tsp vinegar, a pinch of chilli flakes.

1. Simmer water; whisk in miso, seasoning, sliced garlic. 2 min.
2. Poach chicken on medium 3 min; lift out.
3. Cook noodles on medium 2 min 30 sec, loosening.
4. Soft-boil the egg 6 min 30 sec; ice water 1 min, peel, halve.
5. Off the heat, stir in butter and sesame oil until glossy.
6. Serve: noodles, broth, chicken, egg, beansprouts, spring onion; splash vinegar, dust chilli.

Variations: (1) Swap chicken for 100 g mushrooms + 1 tbsp peanut butter. (2) Swap miso for 1 tbsp gochujang + 1 tsp honey.

Tips: (1) Cook noodles in the broth so they absorb flavour, not water it down. (2) Stir butter and oil in off the heat so aroma survives. (3) Eat at once — after 5 min the noodles swell and thin the broth.
`;

function arg(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  const withEquals = process.argv.find((a) => a.startsWith(`--${name}=`));
  return withEquals === undefined ? fallback : withEquals.slice(name.length + 3);
}

const out = arg('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

// The gate, checked here before anything is written: 1-1000 characters.
const chars = [...RECIPE].length;
if (chars < 1 || chars > 1000 || RECIPE.trim().length === 0) {
  process.stderr.write(`one-pack-noodle-bowl: recipe is ${chars} characters, gate needs 1-1000\n`);
  process.exit(1);
}

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, RECIPE, 'utf8');
process.stdout.write(`one-pack-noodle-bowl: wrote entry.txt (${chars} characters)\n`);
