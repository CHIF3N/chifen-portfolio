---
title: MediMate
summary: An offline-first medicine companion for Buea. Ask in Pidgin, find a pharmacy with stock, check a pack, finish the course.
role: Developer, Team Medimates
tags: ['health-tech', 'web', 'mobile']
status: live
year: 2026
liveUrl: https://medimate-buea.vercel.app
cover: ../../assets/covers/medimate.jpg
featured: true
order: 5
note: Prototype. Partner pharmacies, stock and the batch registry are demo data, and the medicine content has not been reviewed by a pharmacist yet.
metrics: ['84 safety tests on the answer engine', 'Works offline', 'English, French and Pidgin', 'Smartphone and USSD']
---

## Problem

Someone has a sick child and half a strip of leftover amoxicillin. They want to know if it will help, where to buy the right thing tonight, and whether the box they are holding is genuine. Those are three questions with three different places to ask.

## Why it matters

Stopping a course because the fever went down, or taking an antibiotic for malaria, are ordinary decisions with bad endings. The advice that helps is short. It has to arrive in the language the person speaks, on the phone they have, whether or not there is data on it.

## My role

Developer for Team Medimates. We built it for the She Innovates Hackathon 2026.

## Stack

React and Vite, Tailwind, Leaflet with OpenStreetMap, and a service worker for offline use. Barcodes are read with ZXing in WebAssembly and printed batch numbers with tesseract.js, both on the device. Vercel Functions handle USSD and Mobile Money.

## Challenges

**No generative AI in the answers.** A chatbot that guesses about medicine is a risk I would not take on a ward. The answer engine is plain rules: it checks for danger signs first, never gives a dose for a prescription-only medicine, and shows the reader how it reached its answer. 84 tests guard that behaviour.

**Spelling.** People write "flagil", "parasitamol" and "ventoline". Search has to know what they meant without quietly swapping one medicine for another. You can play with a small version of it in [searching for medicines nobody can spell](/blog/searching-for-medicines-nobody-can-spell).

**Phones with no internet.** The same service answers over USSD, the menus you get by dialling a code. [How a USSD menu works](/blog/a-ussd-menu-is-one-function) has a phone you can dial.

## Screenshots

The cover shows the welcome screen, where the first choice is your language. The rest is live at [medimate-buea.vercel.app](https://medimate-buea.vercel.app). Open it on a laptop to see the phone and the engine's working side by side.

## Architecture

The rules, the word lists and the medicine data ship with the app, so an answer needs no server. The same core files are bundled into the USSD endpoint, which keeps the two versions from drifting apart. Prices are fixed on the server and payment keys never reach the browser.

## Outcome

A working prototype anyone can open. The answer engine, the offline mode, pack-code reading and the map locations are real. The partner pharmacies, their stock and the recall list are demo data, and payments run in a labelled demo mode.

## Lessons learned

Label the demo parts on the screen itself. When the app says which pharmacies are made up, people can judge the parts that are real.
