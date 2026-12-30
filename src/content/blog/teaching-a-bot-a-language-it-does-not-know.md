---
title: Teaching a bot a language it does not know
description: Ngwa can teach German. It cannot teach Mankon, and pretending would be worse than refusing. How it learns from real speakers instead, with the review system running live on this page.
pubDate: 2026-12-30T10:00:00.000Z
tags: ['AI', 'WhatsApp', 'languages', 'javascript']
draft: false
---

[Ngwa](/work/ngwa) is the WhatsApp assistant I am building for goals and careers. One thing it does is language practice: a tiny lesson every evening, then short quizzes.

For German or French, that is easy. The models behind it have read a great deal of both. Mankon, spoken in Bamenda, is another matter. Ask a language model for a Mankon greeting and you may well get an answer. It will look confident, and I have no reason to believe it.

A learner cannot spot the mistake, because not knowing the language is the reason they asked.

## Two modes

So Ngwa keeps a short list of languages it is allowed to teach. For everything else it changes jobs. It stops being the teacher and becomes the notebook.

```js run title="modes.js"
const language = 'Mankon'; //? 'Mankon' | 'German' | 'Bafut' | 'Swahili' | 'French'

const TEACHABLE = new Set(['english', 'french', 'german', 'spanish', 'portuguese', 'swahili']);

const mode = TEACHABLE.has(language.toLowerCase()) ? 'teach' : 'speaker';

if (mode === 'teach') {
  console.log(`Here are 3 new ${language} words for today.`);
} else {
  console.log(`${language} time! Ask someone who speaks it for 2 or 3 words.`);
  console.log(`Then send them to me like this:  ${language.toLowerCase()}: word = meaning`);
}
```

The list says what is allowed, not what is forbidden. A language nobody thought about lands in the safe mode by default.

In that mode the words come from a grandmother, a neighbour or a friend, ideally in a voice note so the learner hears the sound. Ngwa adds nothing of its own.

## Reading what people send

Nobody wants to fill in a form on WhatsApp. A line like `pidgin: sabi = to know` is enough. The parser ignores lines that do not fit and never tries to repair them.

I use Pidgin in the examples because I can vouch for those words. Edit the message and see what gets through.

```js run title="parse-words.js"
const message = `pidgin: sabi = to know
pidgin: wetin = what
Good evening!
pidgin: pikin = child
klingon: qapla = success`;

const learning = ['Pidgin', 'Mankon'];

function parseWordLines(text, languages) {
  const known = new Map(languages.map((l) => [l.toLowerCase(), l]));
  const words = [];
  for (const line of text.split('\n')) {
    const m = line.match(/^\s*([\p{L} -]{2,30}?)\s*:\s*(.{1,80}?)\s*=\s*(.{1,120}?)\s*$/u);
    const language = m && known.get(m[1].trim().toLowerCase());
    if (language) words.push({ language, word: m[2], meaning: m[3] });
  }
  return words;
}

console.table(parseWordLines(message, learning));
```

"Good evening!" is not a word pair, and nobody here is learning Klingon, so both are skipped.

## Coming back at the right time

Words you learn once are gone by the weekend. Spaced repetition brings each word back just before you would lose it, with longer gaps each time you get it right. Ngwa uses six boxes: 1, 2, 4, 8, 16 and 30 days. One wrong answer sends the word back to the first box.

Set how many reviews you do and where you slip.

```js run title="spaced-repetition.js"
const reviews = 8;     //? 1..12
const forgetAt = 4;    //? 0..12
const startDate = '2027-01-01';

const BOX_DAYS = [1, 2, 4, 8, 16, 30];
const addDays = (date, n) =>
  new Date(Date.parse(`${date}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);

function nextReview(box, correct, today) {
  const next = correct ? Math.min(box + 1, BOX_DAYS.length - 1) : 0;
  return { box: next, dueOn: addDays(today, correct ? BOX_DAYS[next] : 1) };
}

let state = { box: 0, dueOn: addDays(startDate, 1) };
const history = [];
for (let n = 1; n <= reviews; n++) {
  const day = state.dueOn;
  const correct = n !== forgetAt;
  state = nextReview(state.box, correct, day);
  history.push({ review: n, day, answer: correct ? 'right' : 'forgot', nextReview: state.dueOn });
}

console.table(history);
```

Put `forget at` on 0 for a perfect run. After five right answers the word only returns once a month.

The dates are plain text in the learner's own time zone, not timestamps. "Due today" should mean today in Buea, wherever the server happens to be.

## What I like about this design

The honest version turned out to be the better one. A bot that invented Mankon would keep the learner alone with a phone. This one sends them to ask somebody for a word, and that conversation is most of the reason to learn the language.
