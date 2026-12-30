---
title: Searching for medicines nobody can spell
description: People type "flagil", "parasitamol" and "ventoline". Here is the search from MediMate that understands them, in code you can edit and run on this page.
pubDate: 2026-12-30T09:00:00.000Z
tags: ['health-tech', 'algorithms', 'javascript']
draft: false
---

Medicine names are hard to spell in any language. In Buea they also travel between English, French and Pidgin on the way to the search box. Flagyl becomes "flagil". Ventolin becomes "ventoline", because that is how the French box says it.

A search that only matches exact text would answer "no results" to all of those, and "no results" on a health app reads as "this medicine does not exist".

This is how the search in [MediMate](/work/medimate) deals with it. Every block below is live. Change the code, press **Run**, or tap the options under it.

## Step one: make everything look the same

Before comparing anything, strip out what should not matter: capitals, accents and punctuation.

```js run title="normalize.js"
const query = 'Paracétamol 500'; //? 'Paracétamol 500' | 'PANADOL' | 'Co-trimoxazole' | "l'ibuprofène"

function normalize(text) {
  return text
    .toLowerCase()
    .normalize('NFD')                 // é becomes e + a separate accent
    .replace(/[\u0300-\u036f]/g, '')  // drop the accents
    .replace(/[^a-z0-9]+/g, ' ')      // everything else is a space
    .trim();
}

console.log(normalize(query));
```

## Step two: compare how it sounds

Most misspellings are not random. People write what they hear. So the second step turns a name into a rough sound: `ph` becomes `f`, `c` and `q` become `k`, `y` becomes `i`, and doubled letters collapse.

```js run title="sound-key.js"
const typed = 'flagil';   //? 'flagil' | 'amoxycilin' | 'sefalexin' | 'zyrtek'
const correct = 'Flagyl'; //? 'Flagyl' | 'Amoxicillin' | 'Cephalexin' | 'Zyrtec'

function soundKey(text) {
  return text
    .toLowerCase()
    .replace(/ph/g, 'f')
    .replace(/[cq]/g, 'k')
    .replace(/y/g, 'i')
    .replace(/z/g, 's')
    .replace(/h/g, '')
    .replace(/(.)\1+/g, '$1');
}

console.log(typed, '→', soundKey(typed));
console.log(correct, '→', soundKey(correct));
console.log('sounds the same?', soundKey(typed) === soundKey(correct));
```

Match up the pairs with the buttons. Three of them agree. "Sefalexin" does not, because this key hears the C in "Cephalexin" as a K. It is a rough tool, and that is why there is a third step.

## Step three: count the mistakes

Edit distance is the number of single-letter changes needed to turn one word into another. Swapping two neighbouring letters counts as one, since that is one slip of the thumb.

```js run title="edit-distance.js"
const typed = 'parasitamol'; //? 'parasitamol' | 'paracetmaol' | 'panadol' | 'metformin'
const target = 'paracetamol';

function editDistance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 0; j <= b.length; j++) d[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(
        d[i - 1][j] + 1,        // a letter too many
        d[i][j - 1] + 1,        // a letter missing
        d[i - 1][j - 1] + cost, // the wrong letter
      );
      const swapped = i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1];
      if (swapped) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

console.log(`${typed} → ${target}: ${editDistance(typed, target)} change(s)`);
```

## How many mistakes are too many?

This is the part that matters in health software. If the search forgives too much, it starts offering a different medicine with a similar name. That is worse than finding nothing.

So the budget depends on length. Below, `forgiveness` multiplies it. Leave it at 1 and search for "amox". Then push it up and watch unrelated medicines appear.

```js run title="search.js"
const query = 'amoxcilin'; //? 'amoxcilin' | 'flagil' | 'ventoline' | 'losartan' | 'amox'
const forgiveness = 1;     //? 0..4

const medicines = [
  { name: 'Amoxicillin', also: ['Amoxil', 'Clamoxyl'] },
  { name: 'Metronidazole', also: ['Flagyl'] },
  { name: 'Paracetamol', also: ['Panadol', 'Doliprane', 'Efferalgan'] },
  { name: 'Salbutamol', also: ['Ventolin'] },
  { name: 'Amlodipine', also: ['Amlor', 'Norvasc'] },
  { name: 'Omeprazole', also: ['Mopral', 'Losec'] },
  { name: 'Albendazole', also: ['Zentel'] },
];

const budget = (word) => (word.length < 6 ? 1 : word.length < 9 ? 2 : 3) * forgiveness;

function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    row = next;
  }
  return row[b.length];
}

const q = query.toLowerCase();
const results = medicines
  .flatMap((m) => [m.name, ...m.also].map((via) => {
    const term = via.toLowerCase();
    if (term.startsWith(q)) return { medicine: m.name, via, mistakes: 0 };
    return { medicine: m.name, via, mistakes: distance(q, term) };
  }))
  .filter((r) => r.mistakes <= (r.mistakes ? budget(q) : 0))
  .sort((a, b) => a.mistakes - b.mistakes);

if (results.length) console.table(results);
else console.log('No match. Say so, and suggest asking a pharmacist.');
```

"Losartan" is a real medicine that is not in this short list. At the normal setting the search admits that, which is the right answer.

## Never correct in silence

One rule sits on top of all this. When a match needed correcting, MediMate labels the list "Closest matches for" what you typed, and waits for you to choose. The search may guess. It may not decide.

The version in the app also searches for medicine names inside whole sentences and in text read from a photo of the box. It is live at [medimate-buea.vercel.app](https://medimate-buea.vercel.app). The app is a prototype and gives information, not medical advice.
