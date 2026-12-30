---
title: The file says it is a PDF
description: A patient uploads an X-ray. The name says PDF and so does the browser. Both can be wrong. Try to fool the checker running on this page.
pubDate: 2026-12-30T12:00:00.000Z
tags: ['security', 'health-tech', 'javascript']
draft: false
---

The [God's Glory Medical Centre](/work/gods-glory-medical-centre) site lets a patient send X-rays before they travel to the clinic. That means accepting files from strangers, on every kind of phone, and storing them next to medical records.

The usual check looks at the file's name and the type the browser reports. Both come from the sender. Rename `virus.exe` to `scan.pdf` and both will happily say PDF.

## Ask the file instead

Most formats start with a fixed set of bytes, a signature. A PDF begins with the characters `%PDF-`. A PNG begins with a strange byte followed by `PNG`. Renaming a file does not touch those.

Pick what is really inside, then pick the name it was given.

```js run title="detect.js"
const inside = 'windows program'; //? 'pdf' | 'png' | 'jpeg' | 'windows program' | 'web page'
const fileName = 'scan.pdf';      //? 'scan.pdf' | 'xray.png' | 'xray.jpg'

// The first bytes of each kind of file.
const samples = {
  pdf: [0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x37],
  png: [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a],
  jpeg: [0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46],
  'windows program': [0x4d, 0x5a, 0x90, 0x00, 0x03, 0x00, 0x00, 0x00],
  'web page': [...'<!doctyp'].map((c) => c.charCodeAt(0)),
};

const startsWith = (bytes, signature) => signature.every((b, i) => bytes[i] === b);

function detect(bytes) {
  if (startsWith(bytes, [0xff, 0xd8, 0xff])) return 'jpg';
  if (startsWith(bytes, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return 'png';
  if (startsWith(bytes, [0x25, 0x50, 0x44, 0x46, 0x2d])) return 'pdf';
  return null;
}

const bytes = samples[inside];
const claims = fileName.split('.').pop();
const actual = detect(bytes);

console.log('first bytes:', bytes.map((b) => b.toString(16).padStart(2, '0')).join(' '));
console.log('as text:    ', bytes.map((b) => (b > 31 && b < 127 ? String.fromCharCode(b) : '·')).join(''));
console.log('name claims:', claims);
console.log('really is:  ', actual ?? 'not something we accept');

if (actual === claims) console.log('✓ accepted');
else console.error('✗ refused');
```

The two letters at the start of a Windows program are `MZ`, the initials of Mark Zbikowski, who worked on the format at Microsoft. They have been there since the 1980s.

## The signature is not always at the front

Some formats keep it further in. iPhone photos (HEIC) start with a length, then `ftyp`, then a four-letter brand. DICOM, the format hospital scanners use, begins with 128 bytes of nothing in particular and only then says `DICM`.

```js run title="find-signature.js"
const format = 'dicom'; //? 'heic' | 'webp' | 'dicom'

const text = (s) => [...s].map((c) => c.charCodeAt(0));
const files = {
  heic: [0, 0, 0, 24, ...text('ftypheic'), 0, 0, 0, 0],
  webp: [...text('RIFF'), 36, 0, 0, 0, ...text('WEBPVP8 ')],
  dicom: [...Array(128).fill(0), ...text('DICM'), 2, 0],
};

const has = (bytes, offset, word) => text(word).every((b, i) => bytes[offset + i] === b);
const bytes = files[format];

console.table([
  { check: 'ftyp + heic at 4', result: has(bytes, 4, 'ftypheic') },
  { check: 'RIFF at 0, WEBP at 8', result: has(bytes, 0, 'RIFF') && has(bytes, 8, 'WEBP') },
  { check: 'DICM at 128', result: has(bytes, 128, 'DICM') },
]);
```

So the site reads the first 160 bytes of each file. That is enough for every format it accepts, and little enough to do instantly.

## When being strict hurts the patient

It would be tidy to refuse every file without the right signature. DICOM is the exception. Files exported by older machines sometimes lack the marker, and turning away a real scan because the hospital's equipment is old is the worse mistake.

So the rule has two halves. If the bytes clearly say the file is something else, refuse it. If a DICOM file simply has no marker, let it through for a person to look at.

```js run title="decide.js"
const claimed = 'dicom'; //? 'dicom' | 'pdf' | 'jpeg'
const detected = null;   //? null | 'dicom' | 'pdf' | 'jpeg'

const ALWAYS_SIGNED = new Set(['jpeg', 'png', 'webp', 'heic', 'pdf']);

function decide(claimed, detected) {
  if (detected && detected !== claimed) return `Refused. This is really a ${detected} file.`;
  if (!detected && ALWAYS_SIGNED.has(claimed)) return `Refused. A real ${claimed} always has a signature.`;
  if (!detected) return 'Accepted, unconfirmed. A person will look at it.';
  return 'Accepted.';
}

console.log(decide(claimed, detected));
```

## What this does not do

This is not a virus scanner. A genuine PDF with something nasty inside is still a genuine PDF, and this check will wave it through. It answers one question: is this file the kind of thing it says it is?

The other protections do the rest. Uploads go to private storage, they are never run, and nobody can reach them by guessing an address. Each layer is allowed to be simple because it is not alone.
