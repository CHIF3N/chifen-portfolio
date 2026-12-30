---
title: A USSD menu is one function
description: Dial a code, get a menu, no internet needed. Underneath is a single function that takes text and returns text. There is a phone on this page you can dial.
pubDate: 2026-12-30T11:00:00.000Z
tags: ['USSD', 'health-tech', 'low-bandwidth', 'javascript']
draft: false
---

Everyone in Cameroon has used USSD. You dial something like `*126#`, a grey box appears, you press 1, then 3, and money moves. It works on the cheapest phone and it does not need data.

From the outside it looks like old telecom machinery. From a developer's chair it is one of the simplest interfaces there is: one function, text in, text out.

I built one for [MediMate](/work/medimate), so somebody without a smartphone can ask which pharmacy has their medicine.

## The whole protocol

When the user presses a key, the phone company's gateway calls your server. It sends everything typed so far, joined with stars. If someone pressed 2, then 1, you receive `2*1`.

You answer with text that starts with one of two words:

- `CON` keeps the session open and waits for another reply.
- `END` shows the message and hangs up.

That is the format Africa's Talking uses, and there is nothing more to it. Dial through the menu with the buttons.

```js run title="ussd.js"
const typed = ''; //? '' | '1' | '2' | '2*1' | '2*1*2' | '3' | '9'

function respond(text) {
  const [choice, medicine, area] = text ? text.split('*') : [];

  if (!choice) {
    return 'CON MediMate Buea\n1. Pharmacy on duty\n2. Who has my medicine?\n3. Emergency numbers';
  }
  if (choice === '1') return 'END On duty tonight:\nExample Pharmacy, Molyko\n(Demo data)';
  if (choice === '2') {
    if (!medicine) return 'CON Which medicine?\n1. Coartem\n2. Paracetamol\n3. ORS';
    if (!area) return 'CON Your area?\n1. Molyko\n2. Mile 17\n3. Buea Town';
    const med = ['Coartem', 'Paracetamol', 'ORS'][medicine - 1];
    const place = ['Molyko', 'Mile 17', 'Buea Town'][area - 1];
    if (!med || !place) return 'END Invalid choice. Dial again.';
    return `END ${med} near ${place}:\nExample Pharmacy: IN STOCK\n(Demo data)`;
  }
  if (choice === '3') return 'END Ambulance: 119\nEmergency: 112\nPolice: 117\nFire: 118';
  return 'END Invalid choice. Dial again.';
}

const [status, ...screen] = respond(typed).split(' ');
const box = screen.join(' ').split('\n');
const width = Math.max(...box.map((l) => l.length), 24);

console.log('┌' + '─'.repeat(width + 2) + '┐');
for (const line of box) console.log('│ ' + line.padEnd(width) + ' │');
console.log('└' + '─'.repeat(width + 2) + '┘');
console.log(status === 'CON' ? 'waiting for a reply…' : 'session closed');
```

Try adding a fourth menu item. You only need one more line in the first `CON` and one more `if`.

## No memory needed

Notice what is missing. There is no session, no database row saying "this person is on screen two". The full history arrives with every request, so the function can work out where the user is from scratch.

That makes it pleasant to run. Any server can answer any step, a restart loses nothing, and the same function powers both the real endpoint and the practice phone inside the MediMate app.

It is also easy to test. You can walk through every path in a loop.

```js run title="walk-every-path.js"
const depth = 3; //? 1..4

const menu = {
  text: 'Main menu',
  1: { text: 'On duty tonight', end: true },
  2: {
    text: 'Which medicine?',
    1: { text: 'Your area?', 1: { text: 'Coartem near Molyko', end: true }, 2: { text: 'Coartem near Mile 17', end: true } },
    2: { text: 'Your area?', 1: { text: 'Paracetamol near Molyko', end: true } },
  },
  3: { text: 'Emergency numbers', end: true },
};

function walk(node, path = []) {
  console.log('  '.repeat(path.length) + (path.join('*') || '(dial)') + '  ' + node.text + (node.end ? '  ■' : ''));
  if (path.length >= depth) return;
  for (const key of Object.keys(node).filter((k) => /^\d$/.test(k))) walk(node[key], [...path, key]);
}

walk(menu);
```

A path that stops without a ■ at full depth is a dead end, and a person would be stuck there.

## The hard part is the writing

The code is easy. The space is not. A USSD screen holds roughly 160 to 182 characters, depending on the network, and that includes the menu numbers.

```js run title="does-it-fit.js"
const limit = 160; //? 160 | 182
const screen = `Welcome to the MediMate medicine information service for Buea.
Please select one of the following options to continue:
1. Find out which pharmacy is on duty tonight
2. Find out which pharmacy has your medicine
3. Emergency telephone numbers`;

const over = screen.length - limit;
console.log(`${screen.length} characters, limit ${limit}`);
if (over > 0) {
  console.warn(`${over} too many. This is where the phone cuts it off:`);
  console.log(screen.slice(0, limit) + '✂');
} else {
  console.log(`Fits, with ${-over} to spare.`);
}
```

Cut that text until it fits. It is a good exercise, and most apps would be better for it too.

Accents cost extra. If a message contains a character outside the basic phone alphabet, the network may switch to an encoding that fits far fewer characters. The French menu needs its own check.

## Where it stands

MediMate's USSD service runs as a simulator in the app and as a live web endpoint. It is not connected to a real short code, because that takes an agreement with the networks. When that happens, the function will not have to change.
