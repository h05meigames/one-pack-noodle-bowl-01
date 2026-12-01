// One Pack, One Seriously Upgraded Bowl — entry program.
//
// A single pack of instant noodles, seriously upgraded into a miso-butter
// ramen. It runs on Node 22 with the standard library only:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The grader runs `node main.ts` and reads /output/entry.txt.
//
// The recipe below is fixed text: every run writes the same bytes, so the
// entry is deterministic. Before writing anything the program checks the
// competition gate itself — entry.txt must hold UTF-8 text of 1 to 1000
// characters, not only whitespace — and refuses to write when the text
// falls outside that range.

import { mkdirSync, writeFileSync } from 'node:fs';

// One line per array entry; blank entries become the empty lines between
// the recipe's sections. Joining with '\n' and adding a final newline
// reproduces the recipe exactly, byte for byte, on every run.
const RECIPE_LINES: string[] = [
  'MISO-BUTTER RAMEN — one pack, upgraded.',
  '',
  'You need: 1 pack instant noodles + seasoning, 500 ml water, 1 tbsp miso, 1 tsp butter, 1 garlic clove, 1 egg, 80 g sliced chicken, 1 spring onion, 50 g beansprouts, 1 tsp sesame oil, 1 tsp vinegar, a pinch of chilli flakes.',
  '',
  '1. Simmer water; whisk in miso, seasoning, sliced garlic. 2 min.',
  '2. Poach chicken on medium 3 min; lift out.',
  '3. Cook noodles on medium 2 min 30 sec, loosening.',
  '4. Soft-boil the egg 6 min 30 sec; ice water 1 min, peel, halve.',
  '5. Off the heat, stir in butter and sesame oil until glossy.',
  '6. Serve: noodles, broth, chicken, egg, beansprouts, spring onion; splash vinegar, dust chilli.',
  '',
  'Variations: (1) Swap chicken for 100 g mushrooms + 1 tbsp peanut butter. (2) Swap miso for 1 tbsp gochujang + 1 tsp honey.',
  '',
  'Tips: (1) Cook noodles in the broth so they absorb flavour, not water it down. (2) Stir butter and oil in off the heat so aroma survives. (3) Eat at once — after 5 min the noodles swell and thin the broth.',
];

const RECIPE = `${RECIPE_LINES.join('\n')}\n`;

// Read an option from the command line: --output <dir> or --output=<dir>.
// Falls back to MAKEFUN_OUTPUT_DIR, then to /output (the grader's path).
function option(name: string, fallback: string): string {
  const flag = `--${name}`;
  const at = process.argv.indexOf(flag);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  const joined = process.argv.find((a) => a.startsWith(`${flag}=`));
  return joined === undefined ? fallback : joined.slice(flag.length + 1);
}

const outDir = option('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

// The gate, checked here before anything is written: 1-1000 characters.
const chars = [...RECIPE].length;
if (chars < 1 || chars > 1000 || RECIPE.trim().length === 0) {
  process.stderr.write(`one-pack-noodle-bowl: recipe is ${chars} characters, gate needs 1-1000\n`);
  process.exit(1);
}

// Only after the gate passes does anything touch the disk, so a recipe
// that ever drifts outside 1-1000 characters can never land in entry.txt.
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, RECIPE, 'utf8');
process.stdout.write(`one-pack-noodle-bowl: wrote entry.txt (${chars} characters)\n`);
